import { writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

// Pin the passkey release, keeping the existing Worker and D1 bindings.
// Source for this build lives at the upstream revision below, not in the legacy src/ directory.
const revision = '7feed4ee1f1c7f7625b30db41ff0fe7420135cec';
const sha256 = '681f45b59daa403e3d2cddbd94ba839705cfc02a77d3b30196ad17e515ca9c72';
const response = await fetch('https://raw.githubusercontent.com/DestinyWei/daily-settlement-worker/' + revision + '/worker.js', { redirect: 'error' });
if (!response.ok) throw new Error('Release fetch failed: ' + response.status);
const release = Buffer.from(await response.arrayBuffer());
if (createHash('sha256').update(release).digest('hex') !== sha256) throw new Error('Release integrity check failed');
await writeFile(new URL('./worker.js', import.meta.url), release);
console.log('Daily Settlement 3.1.0 / passkey release verified');
