// Katalog tekstów jednolitych → pakiet, zmiany po t.j. z API ELI, sygnatury, sprawdzanie przepisów w odpowiedzi.
import { actFromRow, catalogToPack, refreshPack, listDomains, fetchCatalog } from '../js/core/tjcatalog.js';
import { checkAct } from '../tools/katalog-tj.mjs';
import { readFileSync } from 'node:fs';
import { changesAfterTj, normSig, msSearchUrl, parseMsSearch } from '../js/core/sources.js';
import { checkRefs } from '../js/core/structure.js';
import { normPack } from '../js/core/packs.js';

const DOM = { id: 'dr-02', code: 'DR-02', name: 'Prawo cywilne, rodzinne i gospodarcze', topics: 'KC, KPC.', updated: '2026-12-02' };
const ROWS = [
  { short: 'KC', title: 'Kodeks cywilny', eli: 'DU/2026/795', core: true, changes: [{ eli: 'DU/2026/507', from: '2028-11-01', pending: true }] },
  { short: '', kind: '', title: 'Prawo bankowe', eli: 'DU/2026/38', core: true, changes: [{ eli: 'DU/2026/331', from: '2026-03-28', pending: false }, { eli: 'DU/2026/1206', from: '2026-09-29', pending: false }] },
  { title: 'Konstytucja', eli: 'DU/1997/483', original: true, core: true, changes: [] },
  { kind: 'Rozporządzenie Rady Ministrów', title: 'w sprawie ograniczeń wolności i praw', eli: 'DU/2023/263', changes: [] },
  { title: 'O kosztach sądowych w sprawach cywilnych', eli: 'DU/2025/1228', changes: [] },
];
const resp = (body, status = 200) => ({ ok: status < 400, status, headers: { get: () => 'application/json' }, json: async () => body, text: async () => typeof body === 'string' ? body : JSON.stringify(body) });

export default async function (T) {
  const t = (msg, f) => T.ok(f(), msg);
  const a = ROWS.map(actFromRow);
  t('akt: słowo do sprawdzenia tytułu bez spójników na końcu', () => a[0].expect === 'Kodeks cywilny' && a[4].expect === 'kosztach sądowych' && a[3].expect === 'ograniczeń wolności');
  t('akt: fraza tekstu jednolitego i opis', () => a[4].tj === 'o kosztach sądowych w sprawach cywilnych' && a[2].note === 'Konstytucja (akt pierwotny, bez t.j.)' && a[0].note === 'KC – Kodeks cywilny – tekst jednolity' && a[3].note.startsWith('Rozporządzenie Rady Ministrów w sprawie'));
  const pk = catalogToPack(DOM, ROWS);
  t('pakiet: akty główne, pochodzenie, zmiany po t.j.', () => pk.id === 'tj-dr-02' && pk.acts.length === 3 && pk.origin.catalog.domain === 'dr-02' && pk.origin.catalog.at === '2026-12-02' && pk.acts[1].changes.length === 2);
  t('pakiet: wszystkie akty', () => catalogToPack(DOM, ROWS, { coreOnly: false }).acts.length === 5);
  const n = normPack(pk);
  t('normPack zachowuje pochodzenie i zmiany po t.j.', () => n.origin.catalog.coreOnly === true && n.acts[1].changes[1].eli === 'DU/2026/1206' && !('changes' in normPack({ acts: [{ eli: 'DU/2026/1', expect: 'x' }] }).acts[0]));

  // kopia katalogu (JSON) i odświeżenie pakietu: nowy numer t.j. dla KC, nowy akt
  const real = globalThis.fetch;
  const J = ROWS.map(r => ({ ...r, changes: (r.changes || []).map(c => ({ eli: c.eli, from: c.from })) }));
  J[0].eli = 'DU/2026/1500'; J.splice(2, 0, { short: 'KRO', title: 'Kodeks rodzinny i opiekuńczy', eli: 'DU/2026/236', core: true });
  globalThis.fetch = async url => /dziedziny\.json$/.test(url) ? resp({ updated: '2026-12-03', domains: [{ id: 'dr-02', code: 'DR-02', name: DOM.name, topics: DOM.topics }] }) : /dr-02\.json$/.test(url) ? resp({ acts: J }) : resp('', 404);
  try {
    const ds = await listDomains('katalog-tj/'), rows2 = await fetchCatalog(ds[0], 'katalog-tj/');
    t('kopia katalogu: dziedziny z datą, „jeszcze nie obowiązuje” liczone na dziś', () => ds[0].updated === '2026-12-03' && rows2[0].changes[0].pending === true && rows2[1].changes[0].pending === false && rows2.length === 6);
    const r = await refreshPack({ ...n, name: 'Mój pakiet', wiki: ['Hipoteka'] });
    t('odświeżenie: nowy numer t.j., nowy akt, nazwa i hasła zostają', () => r.diff.renumbered.length === 1 && r.diff.renumbered[0].to === 'DU/2026/1500' && r.diff.added.length === 1 && r.pack.name === 'Mój pakiet' && r.pack.wiki[0] === 'Hipoteka' && r.pack.origin.catalog.at === '2026-12-03');
  } catch (e) { T.ok(false, 'kopia katalogu: ' + e.message); }

  // zmiany po t.j. z API ELI
  const API = {
    'DU/2026/38': { ELI: 'DU/2026/38', legalStatusDate: '2025-12-10', promulgation: '2026-01-12', references: { 'Tekst jednolity dla aktu': [{ id: 'DU/1997/939' }] } },
    'DU/1997/939': { ELI: 'DU/1997/939', references: { 'Akty zmieniające': [{ id: 'DU/2026/331', date: '2026-03-28' }, { id: 'DU/2026/1206', date: '2099-01-11' }, { id: 'DU/2025/10', date: '2025-02-01' }], 'Inf. o tekście jednolitym': [{ id: 'DU/2024/1646' }, { id: 'DU/2026/38' }] } },
    'DU/1997/939/references': { 'Akty zmieniające': [{ act: { ELI: 'DU/2026/331', promulgation: '2026-03-13', title: 'Ustawa A' } }, { act: { ELI: 'DU/2026/1206', promulgation: '2026-09-01', title: 'Ustawa B' } }, { act: { ELI: 'DU/2025/10', promulgation: '2025-01-20', title: 'Stara' } }] },
    'DU/2026/38/references': { 'Nowelizacje po tekście jednolitym': [{ act: { ELI: 'DU/2026/846', promulgation: '2026-06-01', title: 'Ustawa C' } }] },
  };
  globalThis.fetch = async url => { const k = String(url).replace('https://api.sejm.gov.pl/eli/acts/', ''); return API[k] ? resp(API[k]) : resp({}, 404); };
  try {
    const r = await changesAfterTj('DU/2026/38');
    t('zmiany po t.j.: ogłoszone po progu + sekcja obwieszczenia, bez starszych', () => r.base === 'DU/1997/939' && r.changes.map(x => x.eli).join() === 'DU/2026/331,DU/2026/1206,DU/2026/846');
    t('zmiany po t.j.: daty wejścia w życie i przyszłe', () => r.changes[0].from === '2026-03-28' && !r.changes[0].pending && r.changes[1].pending && r.changes[2].from === '' && r.newerTj.length === 0);
  } catch (e) { T.ok(false, 'zmiany po t.j.: ' + e.message); }
  globalThis.fetch = real;

  t('sygnatura: spacje i ukośnik', () => normSig('  iii  czp 25 / 11 ') === 'III CZP 25/11');
  t('portal orzeczeń: adres z kontekstem Tapestry (17 pozycji)', () => msSearchUrl('I C 100/15') === 'https://orzeczenia.ms.gov.pl/search/advanced/$N/I$0020C$0020100$002f15/' + Array(15).fill('$N').join('/') + '/1');
  t('portal orzeczeń: wyniki i brak wyników', () => { const r = parseMsSearch('<span class="big_number">2</span><a href="/details/$N/151500000000503_I_C_000100_2015_Uz_2015-05-05_001">x</a><a href="/details/$N/151500000000503_I_C_000100_2015_Uz_2015-05-05_001">y</a>');
    return r.count === 2 && r.ids.length === 1 && parseMsSearch('Nie znaleziono żadnego wyniku pasującego do zapytania').count === 0; });

  const kc = { id: 'kc', name: 'Kodeks cywilny', status: 'zatwierdzony', text: 'Art. 1.\nA.\n\nArt. 385¹. § 1. B.\n\nArt. 405. C.' };
  const rc = checkRefs('Zgodnie z art. 385¹ § 1 k.c. oraz art. 999 k.c., a także art. 69 Prawa bankowego i art. 5.', [kc]);
  t('przepisy w odpowiedzi: ✓ jest, ✗ brak w akcie, ? poza biblioteką, ? bez aktu', () => rc.map(x => x.status).join() === 'ok,brak,poza,bez-aktu' && rc[0].doc === 'kc' && rc[0].art === '385^1');

  const fake = async eli => eli === 'DU/2026/38' ? { changes: [], newerTj: ['DU/2026/900', 'DU/2026/1200'] } : { changes: [{ eli: 'DU/2026/1300', from: '2027-01-01', pending: true }], newerTj: [] };
  const ca = await checkAct({ eli: 'DU/2026/38', changes: [{ eli: 'DU/2026/331', from: '2026-03-28' }] }, { changesAfter: fake });
  t('skrypt: nowszy t.j. (najnowszy z kilku) i nowa lista zmian', () => ca.renumbered && ca.eli === 'DU/2026/1200' && ca.changes[0].eli === 'DU/2026/1300' && ca.changed);
  const cb = await checkAct({ eli: 'DU/2026/1200', changes: [{ eli: 'DU/2026/1300', from: '2027-01-01' }] }, { changesAfter: fake });
  t('skrypt: bez zmian, gdy nic nowego', () => !cb.changed && !cb.renumbered);
  const idx = JSON.parse(readFileSync(new URL('../katalog-tj/dziedziny.json', import.meta.url), 'utf8'));
  const d04 = JSON.parse(readFileSync(new URL('../katalog-tj/dr-04.json', import.meta.url), 'utf8'));
  t('kopia w repozytorium: 15 dziedzin, poprawne ELI, akty główne', () => idx.domains.length === 15 && d04.acts.every(a => /^DU\/\d{4}\/\d+$/.test(a.eli) && a.title) && d04.acts.some(a => a.core && a.short === 'KP'));
}
