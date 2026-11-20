"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RotateCcw, Shield, ShoppingBag, Truck } from "react-feather";
import QuantitySelector from "@/app/components/QuantitySelector";
import { useCart } from "@/app/components/CartProvider";
import RatingStars from "@/app/components/RatingStars";
import { formatCategory, formatPrice } from "@/lib/product-utils";

type ProductPurchaseProps = {
  id: number;
  title: string;
  image: string;
  price: number;
  category: string;
  rating: number;
  ratingCount: number;
};

const SIZES = ["S", "M", "L", "XL"];
const COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "Gray", hex: "#9ca3af" },
  { name: "Sand", hex: "#d8c7ae" },
];

export default function ProductPurchase({
  id,
  title,
  image,
  price,
  category,
  rating,
  ratingCount,
}: ProductPurchaseProps) {
  const { addItem } = useCart();
  const router = useRouter();
  const [size, setSize] = useState("M");
  const [color, setColor] = useState(COLORS[0].name);
  const [quantity, setQuantity] = useState(1);

  function handleAddToCart(goToCart = false) {
    addItem(
      { id, title, image, price, size, color },
      quantity,
    );
    if (goToCart) router.push("/cart");
  }

  return (
    <div>
      <p className="text-sm font-medium text-muted">{formatCategory(category)}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>

      <div className="mt-3 flex items-center gap-3">
        <RatingStars rating={rating} size={16} showValue />
        <span className="text-sm text-muted">{ratingCount} reviews</span>
        <span className="h-4 w-px bg-line" />
        <span className="text-sm text-muted">In stock</span>
      </div>

      <p className="mt-5 text-3xl font-black">{formatPrice(price)}</p>
      <p className="mt-4 text-sm leading-7 text-muted">
        Carefully selected for quality and everyday comfort. A versatile piece that
        pairs effortlessly with the rest of your wardrobe.
      </p>

      <div className="mt-7">
        <p className="text-sm font-semibold">
          Select color <span className="ml-1 text-muted">— {color}</span>
        </p>
        <div className="mt-3 flex gap-2.5">
          {COLORS.map((option) => (
            <button
              key={option.name}
              type="button"
              onClick={() => setColor(option.name)}
              aria-label={option.name}
              aria-pressed={color === option.name}
              className={`grid h-9 w-9 place-items-center rounded-full border-2 transition-all ${
                color === option.name ? "border-ink" : "border-transparent"
              }`}
            >
              <span
                className="h-7 w-7 rounded-full border border-black/10"
                style={{ backgroundColor: option.hex }}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Select size</p>
          <button type="button" className="text-xs font-medium underline underline-offset-4">
            Size guide
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSize(option)}
              aria-pressed={size === option}
              className={`h-10 min-w-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
                size === option
                  ? "border-ink bg-ink text-white"
                  : "border-line hover:border-ink"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <button
          type="button"
          onClick={() => handleAddToCart(false)}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          <ShoppingBag size={17} /> Add to cart
        </button>
      </div>

      <button
        type="button"
        onClick={() => handleAddToCart(true)}
        className="mt-3 h-11 w-full rounded-full border border-ink text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
      >
        Buy it now
      </button>

      <div className="mt-8 grid gap-3 border-t border-line pt-6 text-sm">
        <div className="flex items-center gap-3">
          <Truck size={19} strokeWidth={1.7} />
          <span>Free shipping on orders over $150</span>
        </div>
        <div className="flex items-center gap-3">
          <Shield size={19} strokeWidth={1.7} />
          <span>2 year warranty and protection</span>
        </div>
        <div className="flex items-center gap-3">
          <RotateCcw size={19} strokeWidth={1.7} />
          <span>Free 30-day returns and exchanges</span>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted">
        Need help?{" "}
        <Link href="/category" className="font-semibold text-ink underline underline-offset-4">
          Contact our support team
        </Link>
      </p>
    </div>
  );
}
