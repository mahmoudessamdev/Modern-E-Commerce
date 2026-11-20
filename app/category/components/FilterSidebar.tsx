"use client";

import { X } from "react-feather";
import { formatCategory } from "@/lib/product-utils";

type FilterSidebarProps = {
  categories: string[];
  categoryCounts: Record<string, number>;
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  maxPrice: number;
  priceLimit: number;
  onPriceChange: (value: number) => void;
  minRating: number;
  onRatingChange: (value: number) => void;
  onClear: () => void;
  onClose?: () => void;
};

export default function FilterSidebar({
  categories,
  categoryCounts,
  selectedCategories,
  onToggleCategory,
  maxPrice,
  priceLimit,
  onPriceChange,
  minRating,
  onRatingChange,
  onClear,
  onClose,
}: FilterSidebarProps) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Filters</h2>
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close filters">
            <X size={20} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-semibold text-accent underline underline-offset-4"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <h3 className="text-sm font-bold">Category</h3>
        <div className="mt-3 space-y-2.5">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-2.5 text-sm"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => onToggleCategory(category)}
                className="h-4 w-4 accent-ink"
              />
              <span className="flex-1">{formatCategory(category)}</span>
              <span className="text-xs text-muted">
                {categoryCounts[category] ?? 0}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <h3 className="text-sm font-bold">Price</h3>
        <p className="mt-3 text-sm text-muted">
          Up to <span className="font-bold text-ink">${maxPrice}</span>
        </p>
        <input
          type="range"
          min={0}
          max={priceLimit}
          step={10}
          value={maxPrice}
          onChange={(event) => onPriceChange(Number(event.target.value))}
          aria-label="Maximum price"
          className="mt-3 w-full accent-ink"
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>$0</span>
          <span>${priceLimit}</span>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <h3 className="text-sm font-bold">Minimum rating</h3>
        <div className="mt-3 space-y-2.5">
          {[0, 3, 4].map((rating) => (
            <label key={rating} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="radio"
                name="rating"
                checked={minRating === rating}
                onChange={() => onRatingChange(rating)}
                className="h-4 w-4 accent-ink"
              />
              <span>{rating === 0 ? "All ratings" : `${rating}+ stars`}</span>
            </label>
          ))}
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClear}
          className="mt-6 w-full rounded-full border border-line py-2.5 text-sm font-semibold hover:border-ink"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
