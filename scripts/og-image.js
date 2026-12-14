// Generează public/og-image.png (imaginea pentru distribuirea pe Facebook a primei pagini
// și a categoriilor) din scripts/og-image.html, folosind Microsoft Edge fără fereastră.
// Rulează: npm run og-image   (doar când schimbi designul din og-image.html)
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const out = path.join(root, 'public', 'og-image.png');

execFileSync(edge, [
  '--headless=new',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  `--screenshot=${out}`,
  pathToFileURL(path.join(root, 'scripts', 'og-image.html')).href,
], { stdio: 'ignore' });

console.log('✓ Imagine generată: public/og-image.png');
