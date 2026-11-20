"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingBag } from "react-feather";
import {
  formatCategory,
  formatPrice,
  getProductSlug,
  productImage,
  type Product,
} from "@/lib/product-utils";
import { useCart } from "./CartProvider";
import RatingStars from "./RatingStars";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [liked, setLiked] = useState(false);
  const href = `/productDetails/${getProductSlug(product)}`;

  return (
    <article className="group">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
        <Link href={href} className="block h-full w-full" aria-label={product.title}>
          <Image
            src={productImage(product)}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => setLiked((value) => !value)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            size={17}
            className={liked ? "fill-accent text-accent" : "text-ink"}
          />
        </button>

        <button
          type="button"
          onClick={() =>
            addItem({
              id: product.id,
              title: product.title,
              image: productImage(product),
              price: product.price,
            })
          }
          aria-label={`Add ${product.title} to cart`}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-ink text-white shadow-lg transition-all hover:bg-accent md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <ShoppingBag size={17} />
        </button>
      </div>

      <div className="mt-3">
        <Link href={href}>
          <h3 className="line-clamp-2-shop min-h-[40px] text-sm font-semibold leading-5 transition-colors hover:text-accent">
            {product.title}
          </h3>
        </Link>
        <div className="mt-1.5">
          <RatingStars rating={product.rating.rate} count={product.rating.count} />
        </div>
        <p className="mt-1.5 text-base font-bold">{formatPrice(product.price)}</p>
        <p className="mt-0.5 text-xs text-muted">{formatCategory(product.category)}</p>
      </div>
    </article>
  );
}
