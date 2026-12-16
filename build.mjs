import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

// Pin the passkey release, keeping the existing Worker and D1 bindings.
// Source for this build lives at the upstream revision below, not in the legacy src/ directory.
const revision = 'd45c4913b680a295136b18714e48d5939f6cc295';
const sha256 = '28870487d4550cf1d56e2a84320842b3738fb567cad862326ef5c48ee2bcae2e';
const response = await fetch('https://raw.githubusercontent.com/DestinyWei/daily-settlement-worker/' + revision + '/worker.js', { redirect: 'error' });
if (!response.ok) throw new Error('Release fetch failed: ' + response.status);
const release = Buffer.from(await response.arrayBuffer());
if (createHash('sha256').update(release).digest('hex') !== sha256) throw new Error('Release integrity check failed');
await writeFile(new URL('./worker.js', import.meta.url), release);
console.log('Daily Settlement 3.3.0 / Gmail release verified');
const path = new URL('./wrangler.jsonc', import.meta.url);
const config = JSON.parse(await readFile(path, 'utf8'));
config.send_email ??= [];
if (!config.send_email.some(b => b.name === 'EMAIL')) config.send_email.push({ name: 'EMAIL' });
await writeFile(path, JSON.stringify(config, null, 2));
