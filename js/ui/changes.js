// Uwaga „zmiany po t.j.” przy dokumencie: po tym tekście jednolitym ogłoszono nowelizacje, których tekst w bibliotece nie zawiera.
import { h, date } from './dom.js';
import { changesText } from '../core/documents.js';

export function changesNote(d) {
  const c = d && d.changesAfter; if (!c || !(c.changes || []).length) return null;
  const later = c.changes.filter(x => x.pending).length, now = c.changes.length - later;
  return h('p.note.chgnote', { title: changesText(c) },
    h('span.tag.c-red', 'zmiany po t.j.'), ' ',
    `Po tym tekście jednolitym ogłoszono ${c.changes.length} ${c.changes.length === 1 ? 'zmianę' : c.changes.length < 5 ? 'zmiany' : 'zmian'}`,
    now && later ? ` (${now} już obowiązuje, ${later} wejdzie w życie później)` : later ? ' (jeszcze nie obowiązują)' : '',
    ': ', c.changes.map(x => x.eli).join(', '), '. Tekst w bibliotece ich nie zawiera.',
    c.newerTj && c.newerTj.length ? ` Jest nowszy tekst jednolity: ${c.newerTj.join(', ')}.` : '',
    h('span.note', ` Źródło: ${c.from === 'katalog' ? 'katalog tekstów jednolitych' : 'API ELI'}, ${date(c.at)}.`));
}
