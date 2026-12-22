import { readdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../../', import.meta.url));
async function inventory(dir) {
  const hashes = new Map();
  async function walk(folder) {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const file = join(folder, entry.name);
      if (entry.isDirectory()) await walk(file);
      else {
        assert(entry.isFile(), 'Unexpected non-file: ' + file);
        const digest = createHash('sha256').update(await readFile(file)).digest('hex');
        hashes.set(relative(dir, file), digest);
      }
    }
  }
  await walk(dir);
  return hashes;
}

const approved = await inventory(resolve(root, 'site'));
const rebuilt = await inventory(resolve(root, 'portfolio/dist'));
const changed = [...new Set([...approved.keys(), ...rebuilt.keys()])]
  .filter(file => approved.get(file) !== rebuilt.get(file));
assert(!changed.length, 'Review differences between site/ and portfolio/dist/ before publishing: ' + changed.join(', '));
const pages = JSON.parse(await readFile(join(root, 'portfolio/tools/expected-pages.json'), 'utf8'));
for (const route of pages) assert(approved.has(route.slice(1) + 'index.html'), route);
console.log('Verified ' + approved.size + ' matching files, including ' + pages.length + ' pages.');
