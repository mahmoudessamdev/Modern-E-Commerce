"use client";

import { useMemo, useState } from "react";
import { Sliders } from "react-feather";
import ProductCard from "@/app/components/ProductCard";
import type { Product } from "@/lib/product-utils";
import FilterSidebar from "./FilterSidebar";

type CatalogProps = {
  products: Product[];
  categories: string[];
  initialSearch: string;
  initialCategory: string;
};

export default function Catalog({
  products,
  categories,
  initialSearch,
  initialCategory,
}: CatalogProps) {
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const priceLimit = useMemo(
    () => Math.ceil(Math.max(...products.map((product) => product.price), 100)),
    [products],
  );
  const [maxPrice, setMaxPrice] = useState(priceLimit);

  const categoryCounts = useMemo(() => {
    return products.reduce<Record<string, number>>((counts, product) => {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
      return counts;
    }, {});
  }, [products]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = products.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }
      if (product.price > maxPrice) return false;
      if (product.rating.rate < minRating) return false;
      if (
        query &&
        !`${product.title} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }
      return true;
    });

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case "title":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return result;
  }, [products, selectedCategories, maxPrice, minRating, search, sort]);

  function clearFilters() {
    setSearch("");
    setSelectedCategories([]);
    setMinRating(0);
    setMaxPrice(priceLimit);
    setSort("featured");
  }

  const sidebar = (
    <FilterSidebar
      categories={categories}
      categoryCounts={categoryCounts}
      selectedCategories={selectedCategories}
      onToggleCategory={(category) =>
        setSelectedCategories((current) =>
          current.includes(category)
            ? current.filter((item) => item !== category)
            : [...current, category],
        )
      }
      maxPrice={maxPrice}
      priceLimit={priceLimit}
      onPriceChange={setMaxPrice}
      minRating={minRating}
      onRatingChange={setMinRating}
      onClear={clearFilters}
      onClose={mobileFiltersOpen ? () => setMobileFiltersOpen(false) : undefined}
    />
  );

  return (
    <div className="mt-8 flex gap-8">
      <aside className="hidden w-56 shrink-0 lg:block">{sidebar}</aside>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3 border-b border-line pb-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold lg:hidden"
          >
            <Sliders size={16} /> Filters
          </button>

          <div className="relative min-w-[180px] flex-1 sm:max-w-xs">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="h-10 w-full rounded-full border border-line px-4 text-sm outline-none focus:border-ink"
            />
          </div>

          <span className="text-sm text-muted">
            {filtered.length} of {products.length} products
          </span>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort products"
            className="ml-auto h-10 rounded-full border border-line bg-white px-4 text-sm font-medium outline-none focus:border-ink"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="title">Name: A–Z</option>
          </select>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center">
            <p className="text-lg font-bold">No products found</p>
            <p className="mt-2 text-sm text-muted">
              Try changing your filters or search terms.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-4">
            {sidebar}
          </div>
        </div>
      )}
    </div>
  );
}
