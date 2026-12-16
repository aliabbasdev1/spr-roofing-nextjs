/**
 * Google Business Profile reviews shown in the <Reviews /> section.
 *
 * Copy each review from the Google Business Profile EXACTLY as written
 * (name as shown on Google, star rating, full text). Never edit or invent reviews.
 *
 * While `reviews` is empty the section is hidden on the live site.
 * In `npm run dev` it shows clearly-labelled SAMPLE cards so the design can be previewed;
 * those samples are never included in a production build.
 */
export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

export const reviews: Review[] = [
  // { name: 'Jane D.', rating: 5, text: 'Paste the review text here exactly as it appears on Google.' },
  {
    name: 'D & A Martin',
    rating: 5,
    text: 'This company was great. Arrived to help with a broken gutter and worked around my busy work schedule - price was reasonable and also assisted to clean some leaves from my gutter and instead of drumming up more work, was honest and said I didn’t need gutter guard at the moment as the gutters were clear and no trees near them. Honestly is hard to find. Well done and I would recommend this company.',
  },
  {
    name: 'nayak nilam',
    rating: 5,
    text: 'They are Exceptionally good\nWe used them once and referred them to our group\nThey never disappoint',
  },
];

/**
 * Overall figures as displayed on the Google Business Profile (e.g. 5.0 and 12).
 * Leave null to hide the rating badge. Update when new reviews come in.
 */
export const googleSummary: { rating: number; count: number } | null = null;

/** Design-preview only (dev server). Not real reviews, never shipped. */
export const sampleReviews: Review[] = [
  { name: 'Sample A.', rating: 5, text: 'Sample review text for layout preview only.' },
  { name: 'Sample B.', rating: 5, text: 'A slightly longer sample review so you can see how the cards look with two or three lines of text.' },
  { name: 'Sample C.', rating: 5, text: 'Short sample.' },
  { name: 'Sample D.', rating: 5, text: 'Another sample review used to fill the columns while real Google reviews are being added.' },
  { name: 'Sample E.', rating: 5, text: 'Sample review text for layout preview only. Replace with genuine reviews.' },
  { name: 'Sample F.', rating: 5, text: 'Sample review, design preview.' },
];
