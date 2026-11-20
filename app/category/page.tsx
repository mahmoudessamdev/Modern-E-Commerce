import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import { getCategories, getProducts } from "@/lib/products";
import type { Product } from "@/lib/product-utils";
import Catalog from "./components/Catalog";

export const metadata: Metadata = {
  title: "Shop all products",
};

type CategoryPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    category?: string | string[];
  }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CategoryPage({ searchParams }: CategoryPageProps) {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="container-shop pt-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="heading-display text-4xl">Shop</h1>
          <p className="mt-2 text-sm text-muted">
            Explore the full Fake Store catalogue — {products.length} products.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="py-24 text-center text-sm text-muted">
            Loading products…
          </div>
        }
      >
        <CatalogLoader
          products={products}
          categories={categories}
          searchParams={searchParams}
        />
      </Suspense>
    </div>
  );
}

async function CatalogLoader({
  products,
  categories,
  searchParams,
}: {
  products: Product[];
  categories: string[];
  searchParams: CategoryPageProps["searchParams"];
}) {
  const params = await searchParams;
  const initialSearch = firstValue(params.search) ?? "";
  const initialCategory = firstValue(params.category) ?? "";

  return (
    <Catalog
      key={`${initialSearch}|${initialCategory}`}
      products={products}
      categories={categories}
      initialSearch={initialSearch}
      initialCategory={initialCategory}
    />
  );
}
