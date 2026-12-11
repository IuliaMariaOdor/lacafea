import { Fragment, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCategory } from '../config/categories.js';
import { getByCategory } from '../lib/content.js';
import { useSeo } from '../lib/useSeo.js';
import ArticleCard from '../components/ArticleCard.jsx';
import AdSlot from '../components/AdSlot.jsx';
import NotFound from './NotFound.jsx';

const PAGE = 12;

export default function CategoryPage() {
  const { category } = useParams();
  const cat = getCategory(category);
  const [count, setCount] = useState(PAGE);
  useSeo({ title: cat?.name, description: cat?.description });
  if (!cat) return <NotFound />;

  const all = getByCategory(cat.slug);
  const list = all.slice(0, count);
  // grupuri de câte 6 articole, cu o reclamă între ele
  const chunks = [];
  for (let i = 0; i < list.length; i += 6) chunks.push(list.slice(i, i + 6));

  return (
    <div style={{ '--accent': cat.color }}>
      <header className="category-head">
        <h1>{cat.name}</h1>
        <p>{cat.description}</p>
      </header>

      {!all.length && <p className="empty">În curând apar primele articole în această categorie.</p>}

      {chunks.map((chunk, i) => (
        <Fragment key={i}>
          <div className="grid">
            {chunk.map((a) => <ArticleCard key={a.slug} article={a} showCategory={false} />)}
          </div>
          {i < chunks.length - 1 && <AdSlot slot="feed" variant="feed" />}
        </Fragment>
      ))}

      {count < all.length && (
        <div className="more">
          <button onClick={() => setCount((c) => c + PAGE)}>Mai multe articole</button>
        </div>
      )}
    </div>
  );
}
