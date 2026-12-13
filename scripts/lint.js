// Tiny lint: v2 handlers must answer through respond(), never res.end directly.
import { readdirSync, readFileSync } from 'node:fs';
let bad = 0;
for (const f of readdirSync('src/api/v2')) {
  const src = readFileSync(`src/api/v2/${f}`, 'utf8');
  if (f !== 'respond.js' && /res\.(end|write)\(/.test(src)) {
    console.error(`lint: src/api/v2/${f} writes the response directly; use respond()`);
    bad++;
  }
}
if (bad) process.exit(1);
console.log('lint ok');
