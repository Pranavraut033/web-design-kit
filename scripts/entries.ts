// Reads the texts of the interactions: entries/*/entry.md, and the group order in master-list.md. The website uses this file too.
// Node built-ins and removable types only, because plain Node runs it.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

interface Starter { label: string; name: string; url: string }
export interface Entry {
  id: string; name: string; also: string; component: string; behaviour: string; driver: string; platform: string; tier: string;
  what: string; use: string; avoid: string; first: Starter[]; sources: string[]; origins: string[];
}

const SHORT = 70;   // a first sentence shorter than this does not explain an interaction, so the card adds the next
const STARTED = [['originated', 'Originally from'], ['popularised', 'Made popular by']];   // entry.md key and its badge label

// Who documents an interaction, read from its source links. The first match wins.
const ORIGINS = [
  ['m3.material.io', 'Material 3'], ['m2.material.io', 'Material 2'], ['material.io', 'Material'],
  ['material-components', 'Material 3'], ['developer.android.com', 'Android'],
  ['developer.apple.com', 'Apple'], ['support.apple.com', 'Apple'],
  ['fluent2.microsoft.design', 'Microsoft Fluent'], ['learn.microsoft.com', 'Microsoft'],
  ['developer.mozilla.org', 'Web platform'], ['web.dev', 'Web platform'], ['w3.org', 'Web platform'],
  ['developer.chrome.com', 'Web platform'], ['nngroup.com', 'Nielsen Norman Group'],
];
const originsOf = (sources: string[]) => [...new Set(sources.flatMap(url => ORIGINS.find(([part]) => url.includes(part))?.[1] ?? []))];

const oneLine = (text: string) => text.trim().split(/\s+/).join(' ');

export interface Group<T> { title: string; items: T[] }

/** Everything that reads, for the library in the folder `root`. */
export function reader(root: string) {
  // Git on Windows can check files out with \r\n, which the patterns below do not know.
  const read = (path: string) => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n');

  /** One entry.md. Throws when it is only half written. */
  function readEntry(id: string): Entry {
    const text = read(`entries/${id}/entry.md`);
    const field = (key: string) => text.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim() ?? '';
    // The whole text under one "## " heading, on one line.
    const section = (title: string) => oneLine(text.match(new RegExp(`^## ${title}\\n+([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'))?.[1] ?? '');

    const underFirstHeading = text.split('\n## ')[1]?.replace(/^.*\n/, '').trim();
    if (!underFirstHeading) throw new Error(`entries/${id}/entry.md has no text under its first heading`);
    const sentences = underFirstHeading.split('\n\n')[0].replaceAll('\n', ' ').split(/(?<=[.!?])\s+/);
    let what = sentences.shift() ?? '';
    while (what.length < SHORT && sentences.length) what += ' ' + sentences.shift();

    const sources = field('sources').split(/,\s+(?=https:\/\/)/).filter(url => url.startsWith('https://'));
    const first = STARTED.flatMap(([key, label]) => {
      const value = field(key), cut = value.indexOf('=');
      return cut < 0 ? [] : [{ label, name: value.slice(0, cut), url: value.slice(cut + 1) }];
    });
    return {
      id, first, sources, what, name: field('name'), also: field('also_called'), component: field('component'), behaviour: field('behaviour'),
      driver: field('driver'), platform: field('platform'), tier: field('tier'), origins: originsOf(sources),
      use: section('When to use'), avoid: section('When not to use'),
    };
  }

  /** The ids of all entries, in order. */
  const entryIds = () => readdirSync(join(root, 'entries')).filter(id => existsSync(join(root, 'entries', id, 'entry.md'))).sort();

  /** Puts entries into the groups and the order of the master list's headings. Those it does not name come last, under "More". */
  function inGroups<T extends { id: string }>(entries: T[]): Group<T>[] {
    const left = new Map(entries.map(e => [e.id, e])), groups: Group<T>[] = [];
    for (const line of read('master-list.md').split('\n')) {
      if (line.startsWith('## ')) { groups.push({ title: line.slice(3).trim(), items: [] }); continue; }
      const entry = left.get(line.match(/^\| ([a-z0-9-]+) \| /)?.[1] ?? '');
      if (entry && groups.length) { groups[groups.length - 1].items.push(entry); left.delete(entry.id); }
    }
    groups.push({ title: 'More', items: [...left.values()] });
    return groups.filter(g => g.items.length);
  }

  return { readEntry, entryIds, inGroups };
}
