"use client";

import { useState } from "react";
import RatingStars from "@/app/components/RatingStars";
import { formatCategory, formatPrice } from "@/lib/product-utils";
import type { Review } from "@/lib/reviews";

type ProductTabsProps = {
  description: string;
  category: string;
  price: number;
  rating: number;
  reviews: Review[];
};

export default function ProductTabs({
  description,
  category,
  price,
  rating,
  reviews,
}: ProductTabsProps) {
  const tabs = [
    "Product Details",
    "Additional Information",
    `Reviews (${reviews.length})`,
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="mt-16">
      <div className="flex gap-6 overflow-x-auto border-b border-line">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(index)}
            className={`whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition-colors ${
              active === index
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="py-7 text-sm leading-7 text-[#4b4b4b]">
        {active === 0 && (
          <div className="max-w-3xl">
            <p>{description}</p>
            <p className="mt-4">
              Designed with attention to detail, this piece combines comfort and
              a modern silhouette. Perfect for everyday wear and easy to style for
              any occasion.
            </p>
          </div>
        )}

        {active === 1 && (
          <dl className="grid max-w-2xl gap-x-10 gap-y-3 sm:grid-cols-2">
            <div className="flex justify-between gap-4 border-b border-line py-2">
              <dt className="text-muted">Category</dt>
              <dd className="font-semibold text-ink">{formatCategory(category)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line py-2">
              <dt className="text-muted">Price</dt>
              <dd className="font-semibold text-ink">{formatPrice(price)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line py-2">
              <dt className="text-muted">Average rating</dt>
              <dd className="font-semibold text-ink">{rating.toFixed(1)} / 5</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line py-2">
              <dt className="text-muted">Availability</dt>
              <dd className="font-semibold text-ink">In stock</dd>
            </div>
          </dl>
        )}

        {active === 2 && (
          <div className="max-w-3xl space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-line pb-5 last:border-0">
                <RatingStars rating={review.rating} size={15} />
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-bold text-ink">{review.name}</span>
                  {review.verified && (
                    <span className="rounded-full bg-[#e7f8ed] px-2 py-0.5 text-[10px] font-bold text-[#01ab31]">
                      Verified
                    </span>
                  )}
                </div>
                <p className="mt-2">{review.text}</p>
                <p className="mt-2 text-xs text-muted">{review.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
