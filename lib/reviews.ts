export type Review = {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
};

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Sarah M.",
    rating: 5,
    date: "12 Oct 2026",
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has been exactly what I was looking for.",
    verified: true,
  },
  {
    id: 2,
    name: "Alex K.",
    rating: 5,
    date: "08 Oct 2026",
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable.",
    verified: true,
  },
  {
    id: 3,
    name: "Emma L.",
    rating: 4,
    date: "02 Oct 2026",
    text: "As someone who's always on the lookout for unique fashion finds, Shop.co has become my go-to destination. Their collections are constantly updated with fresh and exciting pieces.",
    verified: true,
  },
  {
    id: 4,
    name: "Jordan P.",
    rating: 5,
    date: "28 Sep 2026",
    text: "The ordering process was simple and the item arrived exactly as described. I'll definitely be shopping here again.",
    verified: false,
  },
  {
    id: 5,
    name: "Taylor R.",
    rating: 4,
    date: "19 Sep 2026",
    text: "Great value for the price. The fabric feels premium and the fit was spot on. Highly recommend to anyone looking for everyday essentials.",
    verified: true,
  },
];

export function getReviews(count = REVIEWS.length): Review[] {
  return REVIEWS.slice(0, count);
}
