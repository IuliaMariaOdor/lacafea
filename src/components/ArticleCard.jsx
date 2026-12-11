import { Link } from 'react-router-dom';
import { getCategory } from '../config/categories.js';
import { articleUrl } from '../lib/content.js';

export default function ArticleCard({ article, size = 'normal', showCategory = true }) {
  const cat = getCategory(article.category);
  return (
    <article className={`card card-${size}`} style={{ '--accent': cat.color }}>
      <Link to={articleUrl(article)} className="card-link">
        <div className="card-img">
          <img src={article.image} alt={article.title} loading="lazy" width="1200" height="675" />
        </div>
        <div className="card-body">
          {showCategory && <span className="tag">{cat.name}</span>}
          <h3>{article.title}</h3>
          {size !== 'small' && <p>{article.description}</p>}
        </div>
      </Link>
    </article>
  );
}
