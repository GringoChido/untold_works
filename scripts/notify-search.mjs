// Run after a successful production deploy, never as part of the build.
// The IndexNow ownership key is intentionally public; it is not a password.
import { readFile } from 'node:fs/promises';
import { routes } from './routes.mjs';
const origin = 'https://untold.works';
const key = (await readFile(new URL('../public/indexnow-key.txt', import.meta.url), 'utf8')).trim();
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error('Invalid IndexNow key');
const payload = { host: new URL(origin).hostname, key, keyLocation: origin + '/indexnow-key.txt', urlList: routes.map(path => origin + path) };
if (!process.argv.includes('--submit')) {
  console.log(`Dry run: ${routes.length} canonical URLs. Use npm run search:notify only after publishing.`);
} else {
  const liveKey = await fetch(payload.keyLocation);
  if (!liveKey.ok || (await liveKey.text()).trim() !== key) throw new Error('Publish and verify the ownership file before submitting.');
  const response = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(payload) });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow returned ${response.status}: ${await response.text()}`);
  console.log(`IndexNow accepted ${routes.length} URLs (HTTP ${response.status}). Submission is not a guarantee of indexing or ranking.`);
}
