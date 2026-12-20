import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repository = resolve(project, '..');
const output = resolve(project, 'dist');
async function* files(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relative = join(prefix, entry.name);
    if (entry.isDirectory()) yield* files(join(directory, entry.name), relative);
    else yield relative;
  }
}
let count = 0;
for await (const relative of files(output)) {
  const built = await readFile(join(output, relative));
  assert.deepEqual(await readFile(join(repository, relative)), built, `Outdated published file: ${relative}`);
  if (extname(relative) === '.json') JSON.parse(built.toString());
  if (['.html', '.css'].includes(extname(relative))) {
    const text = built.toString();
    const references = extname(relative) === '.html'
      ? [...text.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map(match => match[1])
      : [...text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)].map(match => match[1]);
    for (const reference of references) {
      if (/^(?:[a-z]+:|\/\/|#)/i.test(reference)) continue;
      const target = reference.split(/[?#]/)[0];
      const path = target.startsWith('/') ? join(output, target) : resolve(output, dirname(relative), target);
      assert.ok((await stat(path)).isFile(), `Missing asset ${reference} in ${relative}`);
    }
  }
  count++;
}
console.log(`Verified ${count} published files, JSON documents and HTML/CSS asset references.`);
