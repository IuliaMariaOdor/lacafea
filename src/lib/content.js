import { parseArticle, isPublished } from './frontmatter.js';
import { getCategory } from '../config/categories.js';

// Găsește automat TOATE fișierele .md din src/content/<categorie>/.
// - "metas": doar antetul fiecărui articol (titlu, poză, dată...), inclus direct în site.
//   Vezi pluginul "article-meta" din vite.config.js.
// - "bodies": textul complet, descărcat separat, doar când cititorul deschide articolul.
const metas = import.meta.glob('../content/*/*.md', { query: '?meta', import: 'default', eager: true });
const bodies = import.meta.glob('../content/*/*.md', { query: '?raw', import: 'default' });

export const ARTICLES = Object.entries(metas)
  .map(([path, { meta, excerpt, readingTime, recipe }]) => {
    const [, category, file] = path.match(/content\/([^/]+)\/([^/]+)\.md$/);
    if (!getCategory(category) || !isPublished(meta)) return null;
    return {
      slug: file,
      category,
      title: meta.titlu || file,
      image: meta.imagine || '',
      imageCredit: meta.credit_foto || '',
      date: meta.data || '',
      description: meta.descriere || excerpt,
      readingTime,
      recipe, // pentru rețete: { prep, cook, wait, servings }, altfel null
      loadBody: () => bodies[path]().then((raw) => parseArticle(raw).body),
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
