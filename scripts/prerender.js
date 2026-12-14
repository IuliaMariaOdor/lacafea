// Rulează automat după "npm run build".
// Creează câte un fișier HTML pentru fiecare categorie și articol, cu titlul, descrierea
// și imaginea corecte. Facebook și Google citesc aceste date fără să ruleze JavaScript,
// deci asta face ca link-urile distribuite pe Facebook să apară cu poză și titlu.
// Generează și sitemap.xml + robots.txt pentru Google.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { parseArticle, makeExcerpt, isPublished, recipeInfo, recipeParts, parseMinutes, isoDuration } from '../src/lib/frontmatter.js';
import { SITE } from '../src/config/site.js';
import { CATEGORIES } from '../src/config/categories.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const contentDir = path.join(root, 'src', 'content');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Imaginea pentru distribuire când pagina nu are poză proprie (prima pagină, categorii). Vezi scripts/og-image.html.
const DEFAULT_IMAGE = "/og-image.png";
const abs = (u) => (!u ? '' : /^https?:\/\//.test(u) ? u : SITE.url + (u.startsWith('/') ? u : '/' + u));

const adsTag = SITE.adsense.client
  ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsense.client}" crossorigin="anonymous" data-adsense="1"></script>`
  : '';

// Pozele articolelor sunt în WebP, pe care Facebook și WhatsApp nu le afișează sigur în previzualizări.
// Pentru distribuire, facem din fiecare o copie JPG de 1200×630 (formatul recomandat de Facebook),
// direct în dist/og/ – deci nu ajung în git.
async function shareImage(imagine, category, slug) {
  if (!imagine || !imagine.startsWith('/')) return imagine;
  const src = path.join(root, 'public', imagine);
  if (!fs.existsSync(src)) return imagine;
  const out = `/og/${category}/${slug}.jpg`;
  fs.mkdirSync(path.join(dist, 'og', category), { recursive: true });
  await sharp(src).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(dist, out));
  return out;
}

// Datele de rețetă pentru Google (schema.org/Recipe): pot face rețeta să apară în căutări
// cu poză, timp de preparare și porții.
function recipeJsonLd(meta, body, description, urlPath) {
  const r = recipeInfo(meta);
  const { ingredients, steps } = recipeParts(body);
  const prep = parseMinutes(r.prep);
  const cook = parseMinutes(r.cook);
  const wait = parseMinutes(r.wait);
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: meta.titlu,
    description,
    image: [abs(meta.imagine)],
    datePublished: meta.data,
    author: { '@type': 'Person', name: SITE.owner.name },
    publisher: { '@type': 'Organization', name: SITE.name },
    mainEntityOfPage: SITE.url + urlPath,
    recipeCategory: meta.categorie_reteta || undefined,
    recipeCuisine: 'românească',
    ...(prep && { prepTime: isoDuration(prep) }),
    ...(cook && { cookTime: isoDuration(cook) }),
    ...((prep || cook || wait) && { totalTime: isoDuration(prep + cook + wait) }),
    ...(r.servings && { recipeYield: r.servings }),
    ...(ingredients.length && { recipeIngredient: ingredients }),
    ...(steps.length && { recipeInstructions: steps.map((text) => ({ '@type': 'HowToStep', text })) }),
  };
}

function page({ urlPath, title, description, image, type = 'website', jsonLd }) {
  // Dimensiunea e cunoscută pentru imaginea implicită și pentru copiile din /og/
  const sized = !image || image.startsWith('/og/');
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} – ${SITE.tagline}`;
  const url = SITE.url + urlPath;
  const meta = [
    `<title>${esc(fullTitle)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${esc(title || SITE.name)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:locale" content="ro_RO" />`,
    `<meta property="og:image" content="${esc(abs(image || DEFAULT_IMAGE))}" />`,
    sized && `<meta property="og:image:width" content="1200" />`,
    sized && `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');

  return template
    .replace(/<!--meta:start-->[\s\S]*?<!--meta:end-->/, meta)
    .replace('<!--ads-->', adsTag);
}

function write(urlPath, html) {
  const dir = path.join(dist, urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const urls = [{ loc: '/', priority: '1.0' }];

// Prima pagină
fs.writeFileSync(path.join(dist, 'index.html'), page({ urlPath: '/', description: SITE.description }));

// Pagini statice
for (const [p, t] of [['despre', 'Despre noi'], ['contact', 'Contact'], ['confidentialitate', 'Politica de confidențialitate']]) {
  write(`/${p}`, page({ urlPath: `/${p}`, title: t, description: SITE.description }));
}

// Categorii + articole
let count = 0;
for (const cat of CATEGORIES) {
  write(`/${cat.slug}`, page({ urlPath: `/${cat.slug}`, title: cat.name, description: cat.description }));
  urls.push({ loc: `/${cat.slug}`, priority: '0.8' });

  const dir = path.join(contentDir, cat.slug);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const { meta, body } = parseArticle(fs.readFileSync(path.join(dir, file), 'utf8'));
    if (!isPublished(meta)) continue;
    const slug = file.replace(/\.md$/, '');
    const urlPath = `/${cat.slug}/${slug}`;
    const description = meta.descriere || makeExcerpt(body);
    write(urlPath, page({
      urlPath,
      title: meta.titlu,
      description,
      image: await shareImage(meta.imagine, cat.slug, slug),
      type: 'article',
      jsonLd: recipeInfo(meta) ? recipeJsonLd(meta, body, description, urlPath) : {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.titlu,
        description,
        image: abs(meta.imagine),
        datePublished: meta.data,
        articleSection: cat.name,
        publisher: { '@type': 'Organization', name: SITE.name },
        mainEntityOfPage: SITE.url + urlPath,
      },
    }));
    urls.push({ loc: urlPath, lastmod: meta.data, priority: '0.6' });
    count++;
  }
}

// sitemap.xml + robots.txt
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls
    .map((u) => `  <url><loc>${esc(SITE.url + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.priority}</priority></url>`)
    .join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`✓ Pagini generate: ${count} articole, ${CATEGORIES.length} categorii + sitemap.xml`);
