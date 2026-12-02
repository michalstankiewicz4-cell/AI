// Kopia katalogu tekstów jednolitych (folder katalog-tj/): sprawdzanie i aktualizacja z API ELI Sejmu.
//
//   node tools/katalog-tj.mjs sprawdz    [dr-04 …] [--wszystkie]   – co jest nieaktualne (nic nie zapisuje)
//   node tools/katalog-tj.mjs aktualizuj [dr-04 …] [--wszystkie]   – to samo i zapis zmian do katalog-tj/
//
// sprawdz / aktualizuj pytają API ELI Sejmu (api.sejm.gov.pl) o każdy akt: czy jest nowszy tekst jednolity
// (wtedy numer jest podmieniany) i jakie zmiany ogłoszono po tekście jednolitym (lista z datami wejścia w życie).
// Domyślnie tylko akty główne (ok. 330, kilka minut); --wszystkie = cały katalog (ok. 3 tys. aktów, dłużej).
// Bez listy dziedzin – wszystkie dziedziny. Po zapisie: node tests/run.js, CHANGELOG.md, wersja, commit.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { changesAfterTj } from '../js/core/sources.js';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'katalog-tj');
const today = () => new Date().toISOString().slice(0, 10);
const readJson = f => JSON.parse(readFileSync(join(OUT, f), 'utf8'));
const eliKey = id => { const [, y, p] = String(id).split('/'); return (+y || 0) * 1e6 + (+p || 0); };
const sameChanges = (a = [], b = []) => JSON.stringify(a.map(c => [c.eli, c.from || ''])) === JSON.stringify(b.map(c => [c.eli, c.from || '']));

// jeden akt: nowszy t.j. i zmiany po t.j. (z API ELI)
export async function checkAct(row, { changesAfter = changesAfterTj } = {}) {
  let eli = row.eli, r = await changesAfter(eli);
  if (r.newerTj.length) { eli = r.newerTj.sort((a, b) => eliKey(b) - eliKey(a))[0]; r = await changesAfter(eli); }
  const changes = r.changes.map(c => c.from ? { eli: c.eli, from: c.from } : { eli: c.eli });
  return { eli, changes, renumbered: eli !== row.eli, changed: eli !== row.eli || !sameChanges(row.changes, changes) };
}

// wiele naraz, ale nie za dużo (API publiczne)
async function pool(items, n, fn) {
  let i = 0; const out = [];
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}

export async function check({ ids = [], all = false, save = false, log = console.log, changesAfter } = {}) {
  const index = readJson('dziedziny.json'), sum = { acts: 0, renumbered: 0, changed: 0, errors: 0 };
  for (const d of index.domains.filter(x => !ids.length || ids.includes(x.id))) {
    if (sum.errors >= 5 && sum.errors === sum.acts) break;
    const file = `${d.id}.json`, cat = readJson(file), rows = cat.acts.filter(r => all || r.core);
    log(`${d.code} ${d.name}: sprawdzam ${rows.length} ${all ? 'aktów' : 'aktów głównych'}…`);
    let dirty = false;
    await pool(rows, 4, async row => {
      sum.acts++;
      if (sum.errors >= 5 && sum.errors === sum.acts - 1) { sum.acts--; return; }   // brak połączenia – nie męczymy dalej
      let r; try { r = await checkAct(row, { changesAfter }); } catch (e) { sum.errors++; log(`  ! ${row.eli} ${row.title}: ${/CORS|połączenia/.test(e.message) ? 'brak połączenia z API ELI (api.sejm.gov.pl)' : e.message}`); return; }
      if (!r.changed) return;
      if (r.renumbered) { sum.renumbered++; log(`  ↻ ${row.eli} → ${r.eli}  ${row.short || row.title} – nowszy tekst jednolity`); }
      else { sum.changed++; log(`  ± ${row.eli}  ${row.short || row.title} – zmiany po t.j.: ${r.changes.map(c => c.eli + (c.from ? ' od ' + c.from : '')).join(', ') || 'brak'}`); }
      if (save) { row.eli = r.eli; if (r.renumbered) delete row.original; if (r.changes.length) row.changes = r.changes; else delete row.changes; dirty = true; }
    });
    if (save && dirty) { cat.updated = today(); writeFileSync(join(OUT, file), JSON.stringify(cat) + '\n'); }
  }
  if (save && (sum.renumbered || sum.changed)) { index.updated = today(); writeFileSync(join(OUT, 'dziedziny.json'), JSON.stringify(index, null, 1) + '\n'); }
  if (sum.errors && sum.errors === sum.acts) { log('Brak połączenia z API ELI (api.sejm.gov.pl) – nic nie sprawdzono. Uruchom skrypt na komputerze z internetem.'); return sum; }
  log(`Sprawdzono ${sum.acts}: nowszy t.j. ${sum.renumbered}, inne zmiany po t.j. ${sum.changed}, błędy ${sum.errors}.${save ? (sum.renumbered || sum.changed ? ' Zapisano w katalog-tj/.' : ' Nic do zapisania.') : sum.renumbered || sum.changed ? ' Zapis: node tools/katalog-tj.mjs aktualizuj' : ''}`);
  return sum;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [cmd, ...rest] = process.argv.slice(2), ids = rest.filter(a => /^dr-\d+$/i.test(a)).map(a => a.toLowerCase()), all = rest.includes('--wszystkie');
  if (cmd === 'sprawdz' || cmd === 'aktualizuj') { const s = await check({ ids, all, save: cmd === 'aktualizuj' }); process.exit(s.errors ? 1 : 0); }
  else { console.error('Użycie:\n  node tools/katalog-tj.mjs sprawdz [dr-04 …] [--wszystkie]\n  node tools/katalog-tj.mjs aktualizuj [dr-04 …] [--wszystkie]'); process.exit(2); }
}
