import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

// Pin the passkey release, keeping the existing Worker and D1 bindings.
// Source for this build lives at the upstream revision below, not in the legacy src/ directory.
const revision = '813ddb00af297246050360e21c5c4e95b4f7246b';
const sha256 = '5ef9140233cab34d64e5f37554948530d1f40780ffb18a92fa4c4fac137e9b33';
const response = await fetch('https://raw.githubusercontent.com/DestinyWei/daily-settlement-worker/' + revision + '/worker.js', { redirect: 'error' });
if (!response.ok) throw new Error('Release fetch failed: ' + response.status);
const release = Buffer.from(await response.arrayBuffer());
if (createHash('sha256').update(release).digest('hex') !== sha256) throw new Error('Release integrity check failed');
await writeFile(new URL('./worker.js', import.meta.url), release);
console.log('Daily Settlement 3.2.0 / email release verified');
const path = new URL('./wrangler.jsonc', import.meta.url);
const config = JSON.parse(await readFile(path, 'utf8'));
config.send_email ??= [];
if (!config.send_email.some(b => b.name === 'EMAIL')) config.send_email.push({ name: 'EMAIL' });
await writeFile(path, JSON.stringify(config, null, 2));
