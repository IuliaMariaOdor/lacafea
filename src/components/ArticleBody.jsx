import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import AdSlot from './AdSlot.jsx';
import { SITE } from '../config/site.js';

// Transformă **text** în text îngroșat
function bold(text, keyPrefix) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong> : part
  );
}

// Transformă [text](/adresa) în link: adresele care încep cu „/” rămân pe site,
// celelalte (https://...) se deschid într-o filă nouă.
function inline(text) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!m) return <Fragment key={i}>{bold(part, i)}</Fragment>;
    const [, label, href] = m;
    if (href.startsWith('/')) return <Link key={i} to={href}>{bold(label, i)}</Link>;
    if (/^https?:\/\//.test(href))
      return <a key={i} href={href} target="_blank" rel="noopener noreferrer">{bold(label, i)}</a>;
    return <Fragment key={i}>{bold(label, i)}</Fragment>;
  });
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
 * "1. " = listă numerotată; "> " = citat evidențiat; **text** = îngroșat;
 * [text](/categorie/articol) = link.
 */
export default function ArticleBody({ body }) {
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const every = SITE.adEveryNParagraphs;
  let paragraphs = 0;
  let adDue = false;

  return (
    <div className="article-body">
      {blocks.map((block, i) => {
        const el = renderBlock(block, i);
        if (el.type === 'p') {
          paragraphs++;
          if (paragraphs % every === 0) adDue = true;
        }
        // Reclama nu se pune după un paragraf care anunță o listă („...:”),
        // ca să nu despartă textul de lista lui; se mută la următorul paragraf.
        const showAd = adDue && el.type === 'p' && !/:\**$/.test(block) && i < blocks.length - 2;
        if (showAd) adDue = false;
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
