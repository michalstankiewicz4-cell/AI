// Tekst aktu ze strony HTML API ELI Sejmu (…/eli/acts/DU/{rok}/{poz}/text.html).
//
// Strona ma znaczniki jednostek: <div class="unit unit_arti" data-id="arti_22_1"> z etykietą w <h3>
// (np. „Art. 22<sup>1</sup>.”). Tekst jednolity to obwieszczenie w dwóch częściach: <section id="part_1">
// „Treść obwieszczenia” (przytacza przepisy ustaw zmieniających z ICH numeracją) i <section id="part_2">
// „Załącznik – Tekst jednolity ustawy”. Do biblioteki bierzemy tylko część z tekstem jednolitym – inaczej
// do nauki i do „Struktury” trafiłyby obce artykuły. Przypisy (gloss-link, tooltip-text, gloss-section)
// nie są treścią. Przepis przytoczony wewnątrz innej jednostki (np. ust. → pkt → art.) zostaje w tej samej
// linii w cudzysłowie, żeby nie udawał artykułu aktu.

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const BREAK2 = new Set(['bran', 'chpt', 'titl', 'sect', 'subchpt', 'part', 'book']);
const BLOCK = /^(P|LI|TR|TABLE|UL|OL|BLOCKQUOTE|PRE)$/;
// jednostka zagnieżdżona w ustępie albo punkcie innej jednostki, a mimo to będąca artykułem = przytoczenie
const quoted = el => /(^|-)(pass|pint)_[^-]+-(.*-)?arti_/.test(el.id || '');
const label = sec => ((sec.querySelector('h2') || {}).textContent || '').replace(/\s+/g, ' ').trim();

// linia z samymi etykietami (jednostka bez własnego tekstu, np. „Art. 36a. 2.”, „1)”) łączy się z następną
const LABELS = /^(?:(?:Art\. ?\d+[a-z]*[⁰¹²³⁴⁵⁶⁷⁸⁹]*[a-z]*\.|§ ?\d+[a-z]*[⁰¹²³⁴⁵⁶⁷⁸⁹]*\.|\d+[a-z]*[⁰¹²³⁴⁵⁶⁷⁸⁹]*[.)]|[a-z]{1,2}\))\s*)+$/;
function joinLabels(text) {
  const out = [];
  for (const l of text.split('\n')) {
    const prev = out[out.length - 1];
    if (prev != null && l && LABELS.test(prev)) out[out.length - 1] = prev + ' ' + l; else out.push(l);
  }
  return out.join('\n');
}

export const isEliHtml = doc => !!doc.querySelector('div.unit[data-id]');

// → { text, part: etykieta wybranej części albo '', skipped: [etykiety pominiętych części] }
export function eliHtmlToText(doc) {
  doc.querySelectorAll('script,style,noscript,.tooltip-text,.gloss-link,.gloss-section,.hidden').forEach(e => e.remove());
  const parts = [...doc.querySelectorAll('section[id^="part_"]')];
  const root = parts.find(s => /tekst jednolity/i.test(label(s))) || parts.find(s => !/^treść obwieszczenia/i.test(label(s))) || doc.body;
  const skipped = parts.filter(s => s !== root).map(label).filter(Boolean);
  // indeksy górne: <sup>1</sup> → ¹ (np. art. 22¹, § 1¹, m²)
  root.querySelectorAll('sup').forEach(s => { const t = s.textContent.trim(); s.replaceWith(doc.createTextNode(/^\d+$/.test(t) ? t.replace(/\d/g, d => SUP[d]) : t)); });
  const out = [];
  const walk = (n, inQuote) => {
    if (n.nodeType === 3) { out.push(n.nodeValue.replace(/\s+/g, ' ')); return; }
    if (n.nodeType !== 1) return;
    if (n.tagName === 'H2' && n.parentNode && n.parentNode.classList && n.parentNode.classList.contains('part')) return;   // nagłówek części
    const kind = n.classList.contains('unit') ? ((n.className.match(/unit_(\w+)/) || [])[1] || '') : '';
    const startQuote = kind && !inQuote && quoted(n), q = inQuote || startQuote;
    if (startQuote) out.push(' „');
    else if (kind && !q) out.push(BREAK2.has(kind) ? '\n\n' : '\n');
    else if (!q && BLOCK.test(n.tagName)) out.push('\n');
    n.childNodes.forEach(c => walk(c, q));
    if (/^H[1-6]$/.test(n.tagName)) out.push(BREAK2.has(kind) ? '' : ' ');
    if (startQuote) out.push('” ');
    else if (kind && BREAK2.has(kind) && !q) out.push('\n');
  };
  walk(root, false);
  const text = out.join('')
    .replace(/ /g, ' ').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n')
    .replace(/(^|\n)(Art\. ?[0-9]+[a-z]*[⁰¹²³⁴⁵⁶⁷⁸⁹]*[a-z]*\.)\n(?=§ |\d+[a-z]*[⁰¹²³⁴⁵⁶⁷⁸⁹]*\. )/g, '$1$2 ')   // „Art. 22.” + „§ 1. …” w jednej linii
    .replace(/\n{3,}/g, '\n\n').trim();
  return { text: joinLabels(text), part: root === doc.body ? '' : label(root), skipped };
}
