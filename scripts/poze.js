// Transformă pozele noi din public/images (.jpg, .jpeg, .png) în format WebP,
// cam de două ori mai mic la aceeași calitate, și actualizează automat articolele care le folosesc.
// Rulează:  npm run poze
//
// - lățimea maximă e 1200px (cât afișează site-ul);
// - originalul se șterge după conversie;
// - pozele deja în WebP nu sunt atinse.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imagesDir = path.join(root, 'public', 'images');
const contentDir = path.join(root, 'src', 'content');

const sources = fs.readdirSync(imagesDir).filter((f) => /\.(jpe?g|png)$/i.test(f));
if (sources.length === 0) {
  console.log('Nu există poze noi de transformat (.jpg, .jpeg, .png) în public/images.');
  process.exit(0);
}

// Toate articolele, ca să le actualizăm referințele
const articles = fs.readdirSync(contentDir).flatMap((cat) => {
  const dir = path.join(contentDir, cat);
  return fs.statSync(dir).isDirectory()
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => path.join(dir, f))
    : [];
});

let before = 0;
let after = 0;
for (const file of sources) {
  const src = path.join(imagesDir, file);
  const name = file.replace(/\.(jpe?g|png)$/i, '.webp');
  const dest = path.join(imagesDir, name);
  if (fs.existsSync(dest)) {
    console.log(`! ${name} există deja – am sărit peste ${file}`);
    continue;
  }

  // Citim poza în memorie, ca fișierul original să poată fi șters după aceea (pe Windows)
  await sharp(fs.readFileSync(src))
    .rotate() // respectă orientarea pozelor făcute cu telefonul
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(dest);

  const s1 = fs.statSync(src).size;
  const s2 = fs.statSync(dest).size;
  before += s1;
  after += s2;

  // Înlocuiește /images/poza.jpg cu /images/poza.webp în articole
  let changed = 0;
  for (const md of articles) {
    const text = fs.readFileSync(md, 'utf8');
    const updated = text.split(`/images/${file}`).join(`/images/${name}`);
    if (updated !== text) {
      fs.writeFileSync(md, updated);
      changed++;
    }
  }

  fs.unlinkSync(src);
  console.log(`✓ ${file} → ${name}  (${Math.round(s1 / 1024)} KB → ${Math.round(s2 / 1024)} KB)${changed ? `, actualizat în ${changed} articol(e)` : ''}`);
}

if (before) {
  console.log(`\nTotal: ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB (−${Math.round((1 - after / before) * 100)}%)`);
}
