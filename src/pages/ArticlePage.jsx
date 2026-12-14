import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategory } from '../config/categories.js';
import { getArticle, getRelated, ARTICLES, articleUrl, formatDate } from '../lib/content.js';
import { useSeo } from '../lib/useSeo.js';
import ArticleBody from '../components/ArticleBody.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import ShareButtons from '../components/ShareButtons.jsx';
import AdSlot from '../components/AdSlot.jsx';
import NotFound from './NotFound.jsx';

/**
 * ȘABLONUL COMUN pentru toate articolele.
 * Fiecare articol nou folosește automat aceeași structură:
 * categorie → titlu → dată → imagine → text (cu reclame) → distribuire → "Citește și".
 */
// Textul articolului se descarcă separat (vezi src/lib/content.js), doar pentru articolul deschis.
function useArticleBody(article) {
  const [loaded, setLoaded] = useState({ article: null, body: '' });
  useEffect(() => {
    if (!article) return;
    let cancelled = false;
    article.loadBody().then((body) => {
      if (!cancelled) setLoaded({ article, body });
    });
    return () => { cancelled = true; };
  }, [article]);
  return loaded.article === article ? loaded.body : null;
}

// Caseta de la începutul rețetelor: timp de pregătire, gătire, așteptare și porții.
function RecipeBox({ recipe }) {
  const items = [
    ['Pregătire', recipe.prep],
    ['Gătire', recipe.cook],
    ['Așteptare', recipe.wait],
    ['Porții', recipe.servings],
  ].filter(([, v]) => v);
  return (
    <dl className="recipe-box">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ArticlePage() {
  const { category, slug } = useParams();
  const article = getArticle(category, slug);
  const body = useArticleBody(article);
  useSeo({ title: article?.title, description: article?.description, image: article?.image });
  if (!article) return <NotFound />;

  const cat = getCategory(article.category);
  const related = getRelated(article, 4);
  const latest = ARTICLES.filter((a) => a !== article).slice(0, 5);

  return (
    <div className="article-layout" style={{ '--accent': cat.color }}>
      <article className="article" key={article.slug}>
        <Link to={`/${cat.slug}`} className="tag">{cat.name}</Link>
        <h1>{article.title}</h1>
        <div className="article-meta">
          {formatDate(article.date)} · {article.readingTime} min de citit
        </div>
        {article.recipe && <RecipeBox recipe={article.recipe} />}
        <figure className="article-hero">
          <img src={article.image} alt={article.title} width="1200" height="675" fetchPriority="high" />
          {article.imageCredit && <figcaption>Foto: {article.imageCredit}</figcaption>}
        </figure>

        {body === null
          ? <div className="article-body article-loading" aria-busy="true" />
          : <ArticleBody body={body} />}

        <ShareButtons title={article.title} />

        <AdSlot slot="inArticle" variant="in-article" />

        {related.length > 0 && (
          <section className="related">
            <h2>Citește și</h2>
            <div className="grid grid-2">
              {related.map((a) => <ArticleCard key={a.category + a.slug} article={a} />)}
            </div>
          </section>
        )}
      </article>

      <aside className="sidebar">
        <div className="sidebar-sticky">
          <AdSlot slot="sidebar" variant="sidebar" />
          <h3>Cele mai noi</h3>
          <ol className="latest">
            {latest.map((a) => (
              <li key={a.category + a.slug}>
                <Link to={articleUrl(a)}>{a.title}</Link>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
