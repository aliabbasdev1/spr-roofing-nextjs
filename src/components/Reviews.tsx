import type { CSSProperties } from 'react';
import {
  googleSummary,
  reviews as liveReviews,
  sampleReviews,
  testimonials,
} from '@/content/reviews';
import { site } from '@/lib/site';
import { Rich } from './Rich';

const isDev = process.env.NODE_ENV === 'development';
const MIN_PER_COLUMN = 4;

type DisplayReview = {
  name: string;
  rating: number | null;
  text: string;
  label: string;
};

function Stars({ n }: { n: number }) {
  return (
    <span className="rvw-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {'★★★★★'.slice(0, n)}
      <span className="off">{'★★★★★'.slice(n)}</span>
    </span>
  );
}

function Card({ r, rep = false }: { r: DisplayReview; rep?: boolean }) {
  return (
    <figure className={`rvw-card${rep ? ' rep' : ''}`} aria-hidden={rep || undefined}>
      {r.rating !== null && <Stars n={r.rating} />}
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <span className="av" aria-hidden="true">{r.name.trim().charAt(0).toUpperCase()}</span>
        <span><b>{r.name}</b><small>{r.label}</small></span>
      </figcaption>
    </figure>
  );
}

/** Keep the original animated wall when there are enough entries to fill it. */
function toColumns(items: DisplayReview[], count: number) {
  const cols: DisplayReview[][] = Array.from({ length: count }, () => []);
  items.forEach((r, i) => cols[i % count].push(r));
  return cols.map(col => col.map(r => ({ r, rep: false })));
}

export default function Reviews({
  kicker = 'Customer reviews',
  title = 'What our *customers* say',
  text = 'Feedback from homeowners and businesses across Sydney.',
}: { kicker?: string; title?: string; text?: string }) {
  const liveItems: DisplayReview[] = liveReviews.map(r => ({
    ...r,
    label: 'Google review',
  }));

  const testimonialItems: DisplayReview[] = testimonials.map(r => ({
    name: r.name,
    rating: r.rating,
    text: r.text,
    label: 'Customer review',
  }));

  const isSample = liveItems.length === 0 && testimonialItems.length === 0;
  if (isSample && !isDev) return null;

  const items: DisplayReview[] = isSample
    ? sampleReviews.map(r => ({ ...r, label: 'Sample preview' }))
    : [...liveItems, ...testimonialItems];

  if (!items.length) return null;

  const columnCount = Math.min(3, items.length);
  const canLoop = items.length >= columnCount * MIN_PER_COLUMN;
  const columns = canLoop ? toColumns(items, columnCount) : [];

  return (
    <section className="sec rvw-sec" aria-labelledby="rvw-h">
      <div className="wrap rvw">
        <div className="rvw-copy">
          <p className="kicker rv">{isSample ? 'Review design preview' : kicker}</p>
          <h2 className="rv mt16" id="rvw-h"><Rich text={isSample ? 'Review *card preview*' : title} /></h2>
          <p className="rv body-p">
            {isSample ? 'Sample cards for layout testing only.' : text}
          </p>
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

        {canLoop ? (
          <div className="rvw-wall" style={{ '--cols': columnCount } as CSSProperties}>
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
        ) : (
          // With a small number of reviews, show each once, without cloned cards or animation.
          <div
            className="rvw-wall"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 225px), 1fr))',
              height: 'auto',
              overflow: 'visible',
              maskImage: 'none',
              WebkitMaskImage: 'none',
            }}
          >
            {items.map((r, i) => <Card r={r} key={i} />)}
          </div>
        )}
      </div>
    </section>
  );
}
