// Generează siglele site-ului, folosind Microsoft Edge fără fereastră:
//   public/logo-lacafea.png – sigla lată (5:1), de ex. pentru mesajul de consimțământ Google din AdSense
//   public/logo-profil.png  – poza de profil pentru pagina de Facebook (720×720)
//   public/coperta-facebook.png – fotografia de copertă pentru pagina de Facebook (1640×624)
// Rulează: npm run logo   (doar când schimbi designul din scripts/logo.html sau logo-profil.html)
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const logos = [
  { html: 'logo.html', out: 'logo-lacafea.png', size: '1000,200' },
  { html: 'logo-profil.html', out: 'logo-profil.png', size: '720,720' },
  { html: 'logo-coperta.html', out: 'coperta-facebook.png', size: '1640,624' },
];

for (const { html, out, size } of logos) {
  execFileSync(edge, [
    '--headless=new',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${size}`,
    `--screenshot=${path.join(root, 'public', out)}`,
    pathToFileURL(path.join(root, 'scripts', html)).href,
  ], { stdio: 'ignore' });
  console.log(`✓ Siglă generată: public/${out}`);
}
