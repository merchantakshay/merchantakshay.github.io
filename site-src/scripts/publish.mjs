import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Only files recorded by this build are removed. Independent GitHub Pages
// project paths and other untracked root files are left alone.
const project = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repository = resolve(project, '..');
const output = resolve(project, 'dist');
const manifest = resolve(project, 'published-files.json');
async function list(directory, prefix = '') {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(prefix, entry.name);
    if (entry.isDirectory()) result.push(...await list(join(directory, entry.name), path));
    else result.push(path);
  }
  return result;
}
const next = (await list(output)).sort();
if (!next.includes('index.html')) throw new Error('Missing dist/index.html. Run the Vite build first.');
let previous = [];
try { previous = JSON.parse(await readFile(manifest, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
const obsolete = previous.filter(path => !next.includes(path));
for (const path of obsolete) {
  const target = resolve(repository, path);
  const inside = relative(repository, target);
  if (!inside || inside.startsWith('..') || isAbsolute(inside) || inside.split(/[\\/]/).some(part => part.startsWith('.git'))) {
    throw new Error(`Invalid generated file path: ${path}`);
  }
}
for (const path of obsolete) await rm(resolve(repository, path), { force: true });
// assets/ contains only Vite output, including bundles from before the manifest.
await rm(resolve(repository, 'assets'), { recursive: true, force: true });
await mkdir(resolve(repository, 'assets'), { recursive: true });
for (const entry of await readdir(output)) {
  await cp(resolve(output, entry), resolve(repository, entry), { recursive: true });
}
await writeFile(manifest, JSON.stringify(next, null, 2) + '\n');
console.log(`Updated ${next.length} GitHub Pages files; removed ${obsolete.length} obsolete files.`);
