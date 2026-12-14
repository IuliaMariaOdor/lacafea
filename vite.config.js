import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { parseArticle, makeExcerpt, readingTime, recipeInfo } from './src/lib/frontmatter.js';

// Când un articol e importat cu "?meta", site-ul primește doar antetul lui (titlu, poză, dată,
// descriere) și timpul de citire, nu tot textul. Astfel lista de articole rămâne mică
// oricâte articole ai, iar textul se descarcă doar când cititorul deschide articolul.
function articleMeta() {
  return {
    name: 'article-meta',
    enforce: 'pre',
    load(id) {
      const [file, query = ''] = id.split('?');
      if (!file.endsWith('.md') || !new URLSearchParams(query).has('meta')) return null;
      this.addWatchFile(file);
      const { meta, body } = parseArticle(fs.readFileSync(file, 'utf8'));
      return `export default ${JSON.stringify({ meta, excerpt: makeExcerpt(body), readingTime: readingTime(body), recipe: recipeInfo(meta) })};`;
    },
  };
}

export default defineConfig({
  plugins: [articleMeta(), react()],
});
