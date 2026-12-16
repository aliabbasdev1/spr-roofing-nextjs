import type { CSSProperties } from 'react';
import { googleSummary, reviews as liveReviews, sampleReviews, type Review } from '@/content/reviews';
import { site } from '@/lib/site';
import { Rich } from './Rich';

const isDev = process.env.NODE_ENV === 'development';
const MIN_PER_COLUMN = 4;

function Stars({ n }: { n: number }) {
  return (
    <span className="rvw-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {'★★★★★'.slice(0, n)}
      <span className="off">{'★★★★★'.slice(n)}</span>
    </span>
  );
}

function Card({ r, rep = false }: { r: Review; rep?: boolean }) {
  return (
    <figure className={`rvw-card${rep ? ' rep' : ''}`} aria-hidden={rep || undefined}>
      <Stars n={r.rating} />
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <span className="av" aria-hidden="true">{r.name.trim().charAt(0).toUpperCase()}</span>
        <span><b>{r.name}</b><small>Google review</small></span>
      </figcaption>
    </figure>
  );
}

/** Split reviews round-robin into columns, repeating short columns so the loop never shows a gap. */
function toColumns(items: Review[], count: number) {
  const cols: Review[][] = Array.from({ length: count }, () => []);
  items.forEach((r, i) => cols[i % count].push(r));
  return cols.map((col, ci) => {
    const base = col.length ? col : items.slice(ci % items.length, ci % items.length + 1);
    const filled = base.map(r => ({ r, rep: false }));
    while (filled.length < MIN_PER_COLUMN) filled.push(...base.map(r => ({ r, rep: true })));
    return filled;
  });
}

/**
 * Google reviews wall: heading on the left, three auto-scrolling columns on the right
 * (outer columns move up, the middle one down). Pure CSS animation, pauses on hover,
 * static for visitors who prefer reduced motion.
 */
export default function Reviews({
  kicker = 'Google reviews',
  title = 'What our *customers* say',
  text = 'Real feedback from homeowners and businesses across Sydney, straight from our Google Business Profile.',
}: { kicker?: string; title?: string; text?: string }) {
  const isSample = liveReviews.length === 0;
  if (isSample && !isDev) return null;
  const items = isSample ? sampleReviews : liveReviews;
  const columns = toColumns(items, Math.min(3, items.length));

  return (
    <section className="sec rvw-sec" aria-labelledby="rvw-h">
      <div className="wrap rvw">
        <div className="rvw-copy">
          <p className="kicker rv">{kicker}</p>
          <h2 className="rv mt16" id="rvw-h"><Rich text={title} /></h2>
          <p className="rv body-p">{text}</p>
          {googleSummary && (
            <div className="rvw-score rv">
              <b>{googleSummary.rating.toFixed(1)}</b>
              <div>
                <Stars n={Math.round(googleSummary.rating)} />
                <span>{googleSummary.count} Google review{googleSummary.count === 1 ? '' : 's'}</span>
              </div>
            </div>
          )}
          {site.googleReviewsUrl && (
            <a href={site.googleReviewsUrl} className="btn btn-dark rv" target="_blank" rel="noopener noreferrer">
              Read all reviews on Google
            </a>
          )}
          {isSample && (
            <p className="rvw-dev">Dev preview: sample cards only. Add real reviews in src/content/reviews.ts. This section is hidden on the live site until you do.</p>
          )}
        </div>

        <div className="rvw-wall" style={{ '--cols': columns.length } as CSSProperties}>
          {columns.map((col, ci) => (
            <div className={`rvw-col c${ci + 1}`} key={ci}>
              <div className="rvw-track" style={{ animationDuration: `${col.length * (ci === 1 ? 7 : 6)}s` }}>
                {col.map((c, i) => <Card r={c.r} rep={c.rep} key={`a${i}`} />)}
                <div className="rvw-dup" aria-hidden="true">
                  {col.map((c, i) => <Card r={c.r} key={`b${i}`} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
