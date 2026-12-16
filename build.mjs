import { writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

// Pin the passkey release, keeping the existing Worker and D1 bindings.
// Source for this build lives at the upstream revision below, not in the legacy src/ directory.
const revision = '3df74d2257225e9e5e3f47a431d37607197e5473';
const sha256 = '12626a17a5884d370f57a51e8dcf4591ff289de1615bd19d5c0d4b11110b0053';
const response = await fetch('https://raw.githubusercontent.com/DestinyWei/daily-settlement-worker/' + revision + '/worker.js', { redirect: 'error' });
if (!response.ok) throw new Error('Release fetch failed: ' + response.status);
const release = Buffer.from(await response.arrayBuffer());
if (createHash('sha256').update(release).digest('hex') !== sha256) throw new Error('Release integrity check failed');
await writeFile(new URL('./worker.js', import.meta.url), release);
console.log('Daily Settlement 3.0.0 / passkey release verified');
