// Pakiety z katalogu tekstów jednolitych: dziedziny prawa i obowiązujące teksty jednolite każdej z nich
// (numery Dziennika Ustaw, akty główne, zmiany ogłoszone po t.j.). Korzystamy tylko z danych o aktach.
import { probe } from './sources.js';
import { settings } from './settings.js';
import { log } from './log.js';

// Kopia katalogu leży w tym repozytorium (folder katalog-tj/, ta sama strona – bez CORS):
//   dziedziny.json – { updated, domains: [{ id, code, name, topics, acts, core }] }
//   <id>.json      – { id, code, name, updated, acts: [{ short, kind, title, eli, original, core, changes: [{ eli, from }] }] }
// Sprawdzanie i aktualizacja z API ELI: node tools/katalog-tj.mjs sprawdz | aktualizuj (opis w docs/dane.md).
export const CATALOG_URL = 'katalog-tj/';
export function catalogBase() {
  const u = (((settings() && settings().research) || {}).catalogUrl || CATALOG_URL).trim().replace(/\/?$/, '/');
  return typeof location !== 'undefined' ? new URL(u, location.href).href : u;
}
async function getJson(name, base = catalogBase()) {
  const r = await probe(base + name, { as: 'json', timeout: 30000 });
  if (!r.ok) throw new Error(r.status === 404 ? `Brak pliku katalogu: ${name}.` : r.error || `Serwer odpowiedział kodem ${r.status}.`);
  return r.body;
}
const today = () => new Date().toISOString().slice(0, 10);
export async function listDomains(base) { const o = await getJson('dziedziny.json', base); return (o.domains || []).map(d => ({ ...d, updated: o.updated })); }
// wiersze katalogu dziedziny; „jeszcze nie obowiązuje” liczone na dziś, nie w chwili zapisu kopii
export async function fetchCatalog(domain, base) {
  const o = await getJson(`${domain.id}.json`, base), t = today();
  return (o.acts || []).map(r => ({ short: r.short || '', kind: r.kind || '', title: r.title, eli: r.eli, original: !!r.original, core: !!r.core,
    changes: (r.changes || []).map(c => ({ eli: c.eli, from: c.from || '', pending: !!(c.from && c.from > t) })) }));
}

// słowo do sprawdzenia tytułu w API ELI i fraza obwieszczenia o tekście jednolitym
const lc1 = t => /^O /.test(t) ? 'o ' + t.slice(2) : t;
export function actFromRow(r) {
  const words = lc1(r.title).replace(/^(o|w sprawie)\s+/, '').split(/\s+/);
  const ex = words.slice(0, 3); while (ex.length > 1 && /^(i|w|o|z|na|do|oraz|dla|od|ze|we)$/i.test(ex[ex.length - 1])) ex.pop();
  return { eli: r.eli, expect: ex.join(' ').replace(/[,.;:]$/, ''), tj: lc1(r.title).split(/\s+/).slice(0, 6).join(' ').replace(/[,.;:]$/, ''),
    note: `${r.short ? r.short + ' – ' : r.kind ? r.kind + ' ' : ''}${r.title}${r.original ? ' (akt pierwotny, bez t.j.)' : ' – tekst jednolity'}`.slice(0, 200),
    changes: r.changes.map(x => ({ eli: x.eli, from: x.from, pending: x.pending })) };
}

export function catalogToPack(domain, rows, { coreOnly = true, at = domain.updated || today() } = {}) {
  const pick = coreOnly ? rows.filter(r => r.core) : rows;
  return {
    id: 'tj-' + domain.id, name: `${domain.code} ${domain.name} (katalog t.j.)`,
    description: `Akty z katalogu tekstów jednolitych, dziedzina ${domain.code}: ${domain.topics}`.slice(0, 400) +
      ` Stan katalogu z ${at}; ${coreOnly ? `tylko akty główne (${pick.length} z ${rows.length})` : `wszystkie akty (${rows.length})`}.`,
    origin: { catalog: { domain: domain.id, coreOnly, at } },
    sources: [], wiki: [], questions: [], acts: pick.map(actFromRow),
  };
}

// odświeżenie pakietu z katalogu: nowe numery t.j., nowe i usunięte akty; źródła, hasła i pytania zostają
export async function refreshPack(pk) {
  const o = pk.origin && pk.origin.catalog; if (!o) throw new Error('Ten pakiet nie pochodzi z katalogu tekstów jednolitych.');
  const id = String(o.domain || '').slice(0, 5), domain = (await listDomains()).find(d => d.id === id);
  if (!domain) throw new Error(`Nie ma dziedziny ${id.toUpperCase()} w katalogu.`);
  const fresh = catalogToPack(domain, await fetchCatalog(domain), { coreOnly: o.coreOnly !== false });
  const key = a => a.note.split(' – ')[0], old = new Map(pk.acts.map(a => [key(a), a]));
  const diff = { renumbered: [], added: [], removed: [] };
  for (const a of fresh.acts) { const p = old.get(key(a)); if (!p) diff.added.push(a); else if (p.eli !== a.eli) diff.renumbered.push({ from: p.eli, to: a.eli, note: a.note }); }
  const now = new Set(fresh.acts.map(key)); diff.removed = pk.acts.filter(a => !now.has(key(a)));
  log('info', 'pakiety', `Katalog t.j.: odświeżono „${pk.name}” – nowe numery t.j.: ${diff.renumbered.length}, nowe akty: ${diff.added.length}, usunięte: ${diff.removed.length}`);
  return { pack: { ...pk, ...fresh, id: pk.id, name: pk.name, sources: pk.sources, wiki: pk.wiki, questions: pk.questions }, diff };
}
