import { Fragment } from 'react';
import AdSlot from './AdSlot.jsx';
import { SITE } from '../config/site.js';

// Transformă **text** în text îngroșat
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );
}

function renderBlock(block, key) {
  const lines = block.split('\n');
  if (block.startsWith('### ')) return <h3 key={key}>{inline(block.slice(4))}</h3>;
  if (block.startsWith('## ')) return <h2 key={key}>{inline(block.slice(3))}</h2>;
  if (block.startsWith('> ')) return <blockquote key={key}>{inline(block.replace(/^> ?/gm, ''))}</blockquote>;
  if (lines.every((l) => /^- /.test(l)))
    return <ul key={key}>{lines.map((l, i) => <li key={i}>{inline(l.slice(2))}</li>)}</ul>;
  if (lines.every((l) => /^\d+\. /.test(l)))
    return <ol key={key}>{lines.map((l, i) => <li key={i}>{inline(l.replace(/^\d+\. /, ''))}</li>)}</ol>;
  return <p key={key}>{inline(block.replace(/\n/g, ' '))}</p>;
}

/**
 * Afișează textul articolului și inserează AUTOMAT reclame după fiecare N paragrafe.
 * Format text: paragrafe separate de un rând gol; "## " = subtitlu; "- " = listă;
 * "1. " = listă numerotată; "> " = citat evidențiat; **text** = îngroșat.
 */
export default function ArticleBody({ body }) {
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const every = SITE.adEveryNParagraphs;
  let paragraphs = 0;

  return (
    <div className="article-body">
      {blocks.map((block, i) => {
        const el = renderBlock(block, i);
        if (el.type === 'p') paragraphs++;
        const showAd = el.type === 'p' && paragraphs % every === 0 && i < blocks.length - 2;
        return (
          <Fragment key={i}>
            {el}
            {showAd && <AdSlot slot="inArticle" variant="in-article" />}
          </Fragment>
        );
      })}
    </div>
  );
}
