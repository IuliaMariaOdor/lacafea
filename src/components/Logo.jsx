import { SITE } from '../config/site.js';

// Logo-ul site-ului: ceșcuță de cafea + nume. Culoarea vine din CSS (currentColor).
export default function Logo({ showTagline = true }) {
  return (
    <>
      <span className="logo-name">
        <svg
          className="logo-cup"
          viewBox="0 0 48 48"
          width="1em"
          height="1em"
          style={{ width: '1.05em', height: '1.05em', flexShrink: 0 }}
          aria-hidden="true"
        >
          <g fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 20h24v10a10 10 0 0 1-10 10h-4A10 10 0 0 1 8 30z" />
            <path d="M32 23h3a5 5 0 0 1 0 10h-3" />
            <path d="M15 6c-2 3 2 5 0 8M23 6c-2 3 2 5 0 8" />
          </g>
        </svg>
        {SITE.name}
      </span>
      {showTagline && <small>{SITE.tagline}</small>}
    </>
  );
}
