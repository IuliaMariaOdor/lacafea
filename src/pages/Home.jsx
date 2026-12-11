import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../config/categories.js';
import { ARTICLES, getByCategory } from '../lib/content.js';
import { useSeo } from '../lib/useSeo.js';
import ArticleCard from '../components/ArticleCard.jsx';
import AdSlot from '../components/AdSlot.jsx';

export default function Home() {
  useSeo({});
  const [lead, ...rest] = ARTICLES;
  const side = rest.slice(0, 4);

  return (
    <>
      {lead && (
        <section className="hero">
          <ArticleCard article={lead} size="large" />
          <div className="hero-side">
            {side.map((a) => <ArticleCard key={a.category + a.slug} article={a} size="small" />)}
          </div>
        </section>
      )}

      {CATEGORIES.map((cat, i) => {
        const list = getByCategory(cat.slug).slice(0, 4);
        if (!list.length) return null;
        return (
          <Fragment key={cat.slug}>
            <section className="section" style={{ '--accent': cat.color }}>
              <div className="section-head">
                <h2>{cat.name}</h2>
                <Link to={`/${cat.slug}`}>Vezi toate →</Link>
              </div>
              <div className="grid">
                {list.map((a) => <ArticleCard key={a.slug} article={a} showCategory={false} />)}
              </div>
            </section>
            {i % 2 === 1 && <AdSlot slot="feed" variant="feed" />}
          </Fragment>
        );
      })}
    </>
  );
}
