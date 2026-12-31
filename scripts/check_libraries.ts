// Compares the libraries the skills recommend (scripts/libraries.json) with npm and GitHub.
//   node scripts/check_libraries.ts          prints what needs a look; exit 1 if there is something, 2 if it could not ask
//   node scripts/check_libraries.ts --save   writes today's state after somebody has looked
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export type State = { version: string; license: string; repo: string; state: 'active' | 'quiet' | 'archived' | 'deprecated' };
type List = { checked: string; packages: Record<string, State> };

const FILE = new URL('libraries.json', import.meta.url);
const QUIET_MONTHS = 18; // no push for this long

// What may break: the first number that is not zero. 0.0.84 to 0.0.85 counts, 5.1.0 to 5.2.0 does not.
const line = (version: string) => { const n = version.split('.'); const i = n.findIndex(x => x !== '0'); return n.slice(0, i + 1).join('.'); };

export function compare(name: string, was: State, now: State) {
  const look: string[] = [], small: string[] = [];
  if (now.license !== was.license) look.push(`\`${name}\`: the licence was "${was.license}" and is now "${now.license}". Read it before recommending it again`);
  if (now.state !== was.state) look.push(`\`${name}\`: was ${was.state}, is now ${now.state}`);
  if (now.version !== was.version)
    (line(now.version) === line(was.version) ? small : look).push(`\`${name}\`: ${was.version} is now ${now.version}`);
  return { look, small };
}

async function json(url: string, headers: Record<string, string> = {}) {
  const answer = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
  if (!answer.ok) throw new Error(`${answer.status} from ${url}`);
  return answer.json();
}

async function ask(name: string, { repo }: State): Promise<State> {
  const token = process.env.GITHUB_TOKEN;
  const [npm, git] = await Promise.all([
    json(`https://registry.npmjs.org/${name.replace('/', '%2f')}/latest`),
    json(`https://api.github.com/repos/${repo}`, token ? { authorization: `Bearer ${token}` } : {}),
  ]);
  const months = (Date.now() - Date.parse(git.pushed_at)) / (30.4 * 864e5);
  const state = npm.deprecated ? 'deprecated' : git.archived ? 'archived' : months > QUIET_MONTHS ? 'quiet' : 'active';
  return { version: npm.version, license: npm.license, repo, state };
}

async function main() {
  const list: List = JSON.parse(readFileSync(FILE, 'utf8'));
  const names = Object.keys(list.packages);
  const now = await Promise.all(names.map(name => ask(name, list.packages[name])));
  if (process.argv.includes('--save')) {
    const packages = Object.fromEntries(names.map((name, i) => [name, now[i]]));
    writeFileSync(FILE, JSON.stringify({ checked: new Date().toLocaleDateString('sv'), packages }, null, 2) + '\n');
    return console.log(`${names.length} libraries saved`);
  }
  const all = names.map((name, i) => compare(name, list.packages[name], now[i]));
  const look = all.flatMap(a => a.look), small = all.flatMap(a => a.small);
  const bullets = (items: string[]) => items.map(item => `- ${item}`).join('\n');
  console.log(`${names.length} libraries, last looked at on ${list.checked}.`);
  if (look.length) console.log(`\n**Needs a look**\n\n${bullets(look)}\n\nRead its release notes, try the demos that use it, correct \`skills/ui-interactions/references/creative-libraries.md\` if something there is no longer true, then run \`node scripts/check_libraries.ts --save\`.`);
  if (small.length) console.log(`\n**Small updates, nothing to do**\n\n${bullets(small)}`);
  process.exitCode = look.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main().catch(error => { console.error(`Could not check: ${error.message}`); process.exitCode = 2; });
