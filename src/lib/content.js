import { parseArticle, makeExcerpt, readingTime, isPublished } from './frontmatter.js';
import { getCategory } from '../config/categories.js';

// Încarcă automat TOATE fișierele .md din src/content/<categorie>/
const files = import.meta.glob('../content/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const ARTICLES = Object.entries(files)
  .map(([path, raw]) => {
    const [, category, file] = path.match(/content\/([^/]+)\/([^/]+)\.md$/);
    const { meta, body } = parseArticle(raw);
    if (!getCategory(category) || !isPublished(meta)) return null;
    return {
      slug: file,
      category,
      title: meta.titlu || file,
      image: meta.imagine || '',
      imageCredit: meta.credit_foto || '',
      date: meta.data || '',
      description: meta.descriere || makeExcerpt(body),
      readingTime: readingTime(body),
      body,
    };
  })
  .filter(Boolean)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

export const articleUrl = (a) => `/${a.category}/${a.slug}`;

export const getArticle = (category, slug) =>
  ARTICLES.find((a) => a.category === category && a.slug === slug);

export const getByCategory = (category) => ARTICLES.filter((a) => a.category === category);

export const getRelated = (article, n = 4) => {
  const same = ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug);
  const other = ARTICLES.filter((a) => a.category !== article.category);
  return [...same, ...other].slice(0, n);
};

export const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';
