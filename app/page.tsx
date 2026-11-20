import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "react-feather";
import ProductCard from "@/app/components/ProductCard";
import RatingStars from "@/app/components/RatingStars";
import { getProducts } from "@/lib/products";
import { formatCategory, productImage } from "@/lib/product-utils";
import { getReviews } from "@/lib/reviews";

const BRANDS = ["GUCCI", "PRADA", "ZARA", "CALVIN KLEIN", "VERSACE"];

const STATS = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

const STYLES = [
  { id: 1, label: "Casual" },
  { id: 15, label: "Formal" },
  { id: 13, label: "Party" },
  { id: 5, label: "Gym" },
];

export default async function Home() {
  const [products, reviews] = await Promise.all([
    getProducts(),
    Promise.resolve(getReviews(3)),
  ]);
  const heroProduct =
    products.find((product) => product.id === 3) ?? products[0];
  const styleProducts = STYLES.map(
    (style) => products.find((product) => product.id === style.id) ?? products[0],
  );

  return (
    <>
      {/* Hero */}
      <section className="container-shop pt-6 sm:pt-9">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-surface px-6 py-10 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:px-14 lg:py-14">
          <div className="max-w-[580px]">
            <h1 className="heading-display text-[clamp(2.5rem,6vw,4.25rem)]">
              Find clothes that match your style
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-muted">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of
              style.
            </p>
            <Link
              href="/category"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-colors hover:bg-accent"
            >
              Shop Now <ArrowRight size={17} />
            </Link>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 border-t border-line pt-7">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-black">{stat.value}</p>
                  <p className="mt-0.5 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden h-[430px] lg:block">
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6e2dc]" />
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[40px] bg-[#d8d3cc]" />
            <Image
              src={productImage(heroProduct)}
              alt={heroProduct.title}
              fill
              priority
              sizes="(max-width: 1024px) 0px, 500px"
              className="object-contain p-6 drop-shadow-xl"
            />
            <span className="absolute bottom-6 right-2 rounded-full bg-white px-4 py-2 text-xs font-bold shadow-sm">
              NEW SEASON
            </span>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="container-shop border-y border-line py-8 lg:py-10">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-16 lg:justify-between">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-xl font-black tracking-tight text-[#4b4b4b] sm:text-2xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* Dress style */}
      <section className="container-shop pt-16 lg:pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="heading-display text-3xl sm:text-4xl">Browse by dress style</h2>
          <Link
            href="/category"
            className="hidden items-center gap-1 text-sm font-semibold underline underline-offset-4 sm:flex"
          >
            View all
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {styleProducts.map((product, index) => (
            <Link
              key={STYLES[index].label}
              href="/category"
              className="group relative h-[210px] overflow-hidden rounded-2xl bg-surface sm:h-[230px]"
            >
              <Image
                src={productImage(product)}
                alt={formatCategory(product.category)}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
              <div className="absolute left-5 top-5">
                <p className="text-xl font-bold">{STYLES[index].label}</p>
                <p className="text-xs text-muted">{formatCategory(product.category)}</p>
              </div>
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-1 text-sm font-semibold">
                Shop <ChevronRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-shop pt-16 lg:pt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="heading-display text-3xl sm:text-4xl">New arrivals</h2>
          <Link
            href="/category"
            className="inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/category"
            className="inline-flex h-12 items-center rounded-full border border-line px-8 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-shop pt-16 lg:pt-24">
        <h2 className="heading-display text-center text-3xl sm:text-4xl">
          Our happy customers
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-line p-5 sm:p-6"
            >
              <RatingStars rating={review.rating} size={16} />
              <div className="mt-3 flex items-center gap-2">
                <h3 className="font-bold">{review.name}</h3>
                {review.verified && (
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#01ab31] text-white">
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{review.text}</p>
              <p className="mt-4 text-xs text-muted">{review.date}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
