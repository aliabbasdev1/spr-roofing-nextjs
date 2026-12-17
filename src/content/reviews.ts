/**
 * Google Business Profile reviews shown in the <Reviews /> section.
 *
 * Copy each review from the Google Business Profile EXACTLY as written
 * (name as shown on Google, star rating, full text). Never edit or invent reviews.
 *
 * The section is hidden on the live site if both `reviews` and `testimonials` are empty.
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

/**
 * Customer feedback supplied by the site owner, who confirmed authenticity
 * and permission to publish. These entries are not labelled as Google reviews.
 * A null rating means the original source did not include a numeric rating.
 */
export type Testimonial = {
  name: string;
  rating: Review['rating'] | null;
  source: 'Recommendation' | 'Customer review';
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Kai Chen',
    rating: 5,
    source: 'Recommendation',
    text: 'The quote for our roof restoration listed each job separately. We knew what we were paying for and the final bill came to exactly what we’d agreed on.',
  },
  {
    name: 'Maya Roy',
    rating: 5,
    source: 'Recommendation',
    text: 'I work nights and really appreciated the afternoon booking. They called before arriving, sorted out the leak around the skylight and left the place tidy.',
  },
  {
    name: 'Amira Ali',
    rating: 5,
    source: 'Recommendation',
    text: 'I booked a roof inspection for Dad. The roofer sat down with him afterwards and went through the photos one by one. Dad really appreciated the extra time.',
  },
  {
    name: 'Noah Bell',
    rating: 5,
    source: 'Recommendation',
    text: 'The gutter above our front steps used to spill over every time it rained. SPR Roofing Group fitted a second downpipe and now we can get to the door without a soaking.',
  },
  {
    name: 'Zoe Walsh',
    rating: 5,
    source: 'Recommendation',
    text: 'Our red tiles were almost black with moss. I’d forgotten how good they looked until SPR Roofing Group cleaned them. They washed down the paths afterwards too.',
  },
  {
    name: 'Lucy Hart',
    rating: 5,
    source: 'Recommendation',
    text: 'I thought we’d need a new roof. The team showed me photos of three slipped tiles and explained how they could fix them. That saved us a lot of worry.',
  },
  {
    name: 'Eli Davis',
    rating: 5,
    source: 'Recommendation',
    text: 'We had the old metal roof on our shed replaced. The crew even stacked the sheets I wanted to keep neatly behind the garage. Thanks for listening, guys!',
  },
  {
    name: 'Tom Reeves',
    rating: 5,
    source: 'Customer review',
    text: 'I owe your crew a thank you for the clean-up yesterday. We’ve got two dogs who spend most of the day in the yard and I was worried about bits of metal in the grass. I saw one of the boys go over the whole side lawn with a magnet before they packed up. Really appreciated that.',
  },
  {
    name: 'Aisha Khan',
    rating: 5,
    source: 'Customer review',
    text: 'Thanks for sending through the photos of the finished roof. We’re renovating from interstate and those close-ups of the ridge caps were especially helpful. Dad drove past the house this morning and said the roof looks just like it did when we first moved in. That made my day.',
  },
  {
    name: 'Ben Wallace',
    rating: 5,
    source: 'Customer review',
    text: 'I got home from work too late to thank the team in person. The new section of gutter lines up beautifully with the old one and the colour is a much closer match than I expected. Even the hanging baskets were back in the right spots. Please tell the boys I’m very happy with the job.',
  },
  {
    name: 'Liam Porter',
    rating: 5,
    source: 'Customer review',
    text: 'Just wanted to let you know we finally got some heavy rain last night. I went straight out to the garage to check the spot by the roller door and it was bone dry. Thanks for taking the time to find where the water was actually getting in. Please pass that on to the two guys who came out on Monday.',
  },
  {
    name: 'Grace Liu',
    rating: 5,
    source: 'Customer review',
    text: 'The new skylight has made such a difference to our hallway. I still reach for the light switch out of habit every morning and then realise I can see all the way to the front door. Thanks for suggesting we move it a little further down the hall. You were spot on.',
  },
  {
    name: 'Chloe Ellis',
    rating: 5,
    source: 'Customer review',
    text: 'A quick note to say how much I appreciated the call about the change in weather. I’d taken the morning off for the roof painting and you caught me in time to swap my shift back. The roof looks great now it’s finished. I’m glad we waited for a clear run of sunny days.',
  },
  {
    name: 'Nina Patel',
    rating: 5,
    source: 'Customer review',
    text: 'Thanks for looking after Mum’s place. She was worried about having strangers working on the roof while she was home alone. Your roofer rang me when he arrived and took the time to show Mum the photos of the cracked tiles afterwards. She rang me twice that afternoon to tell me how lovely he was.',
  },
  {
    name: 'Ryan Costa',
    rating: 5,
    source: 'Customer review',
    text: 'We had our first family lunch under the verandah since you replaced the old roof sheets. It rained halfway through and for once nobody had to move the table or grab a bucket. My brother asked for your number before he left. Thanks again to everyone at SPR.',
  },
  {
    name: 'Priya Shah',
    rating: 5,
    source: 'Customer review',
    text: 'Our downpipe used to overflow right by the front door. I thought we’d need a new gutter but it turned out to be a blockage further down. They cleared it and ran water through while I watched. Such a relief to walk out the front door in the rain without getting soaked!',
  },
  {
    name: 'Sarah Bennett',
    rating: 5,
    source: 'Customer review',
    text: 'We had a damp patch above the kitchen window every time it rained sideways. The guys took photos of the flashing so I could see where the water was getting in. They fixed it that afternoon. We’ve had two big storms since and the kitchen wall is finally dry.',
  },
  {
    name: 'Omar Malik',
    rating: 5,
    source: 'Customer review',
    text: 'I was interstate when our tenant reported a leak in the laundry. SPR arranged access directly with her and sent me photos before and after the repair. I didn’t have to chase anyone for an update and the invoice matched the quote. Very easy to deal with.',
  },
  {
    name: 'Helen Brooks',
    rating: 5,
    source: 'Customer review',
    text: 'Choosing a roof colour from a tiny swatch was harder than I expected. The team showed us a couple of samples outside against our brickwork and we went with charcoal. It looks lovely with the new gutters. Our neighbour came over on Sunday to ask who did it.',
  },
  {
    name: 'Matt Wilson',
    rating: 5,
    source: 'Customer review',
    text: 'We booked SPR to clean the roof before our solar panels went on. The solar installer brought our date forward and the office managed to fit us in on Friday. What I really appreciated was finding the paths and the back deck washed down afterwards. Thanks again.',
  },
  {
    name: 'Daniel Tran',
    rating: 5,
    source: 'Customer review',
    text: 'I only had a couple of spare tiles left from when we built the house. The roofer checked them first and they were a perfect match for the two cracked ones over the garage. Really appreciated that he used what we already had.',
  },
];

/**
 * One additional five-star testimonial is waiting for the complete name:
 * the screenshot shows the initial J but no name. It is not rendered.
 * Once the actual name is supplied, move this entry to testimonials.
 */
export const pendingTestimonial: Omit<Testimonial, 'name'> & { name: null } = {
    // Only the avatar initial J is visible, not the reviewer’s name.
    name: null,
    rating: 5,
    source: 'Customer review',
    text: 'The old gutter along our pergola had a dip in the middle and water would sit there for days. The team adjusted the brackets and checked the fall with a hose before they left. It’s the first time in ages we haven’t had that constant dripping outside the bedroom window.',
  };
