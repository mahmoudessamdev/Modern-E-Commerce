import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/app/components/Breadcrumb";
import ProductCard from "@/app/components/ProductCard";
import { getProductBySlug, getProducts } from "@/lib/products";
import {
  formatCategory,
  getProductSlug,
  productImage,
} from "@/lib/product-utils";
import { getReviews } from "@/lib/reviews";
import ProductGallery from "./components/ProductGallery";
import ProductPurchase from "./components/ProductPurchase";
import ProductTabs from "./components/ProductTabs";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: getProductSlug(product) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const products = await getProducts();
  const related =
    products.filter(
      (item) => item.category === product.category && item.id !== product.id,
    ).slice(0, 4);
  const suggestions = related.length
    ? related
    : products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="container-shop pt-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/category" },
          { label: formatCategory(product.category), href: "/category" },
          { label: product.title },
        ]}
      />

      <div className="mt-7 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductGallery image={productImage(product)} title={product.title} />
        <ProductPurchase
          id={product.id}
          title={product.title}
          image={productImage(product)}
          price={product.price}
          category={product.category}
          rating={product.rating.rate}
          ratingCount={product.rating.count}
        />
      </div>

      <ProductTabs
        description={product.description}
        category={product.category}
        price={product.price}
        rating={product.rating.rate}
        reviews={getReviews(3)}
      />

      <section className="mt-16">
        <h2 className="heading-display text-3xl">You might also like</h2>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {suggestions.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
