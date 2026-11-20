"use client";

import { useState, type FormEvent } from "react";
import { Tag } from "react-feather";
import { formatPrice } from "@/lib/product-utils";

const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 15;

export default function OrderSummary({
  subtotal,
  count,
}: {
  subtotal: number;
  count: number;
}) {
  const [promo, setPromo] = useState("");
  const [promoMessage, setPromoMessage] = useState("");

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  function applyPromo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = promo.trim().toUpperCase();
    if (!code) return;
    setPromoMessage(
      code === "SHOP10"
        ? "Promo code applied!"
        : "That promo code isn't valid. Try SHOP10.",
    );
  }

  return (
    <aside className="h-fit rounded-2xl bg-surface p-6 lg:sticky lg:top-32">
      <h2 className="text-xl font-bold">Order Summary</h2>

      <form onSubmit={applyPromo} className="mt-5 flex gap-2">
        <div className="relative flex-1">
          <Tag
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={promo}
            onChange={(event) => {
              setPromo(event.target.value);
              setPromoMessage("");
            }}
            placeholder="Promo code"
            aria-label="Promo code"
            className="h-11 w-full rounded-full border border-line bg-white pl-9 pr-3 text-sm outline-none focus:border-ink"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          Apply
        </button>
      </form>
      {promoMessage && (
        <p className="mt-2 text-xs font-medium text-muted">{promoMessage}</p>
      )}

      <dl className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal ({count} items)</dt>
          <dd className="font-semibold">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd className="font-semibold">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </dd>
        </div>
        {shipping > 0 && (
          <p className="text-xs text-muted">
            Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
          </p>
        )}
        <div className="flex justify-between border-t border-line pt-4 text-lg font-bold">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      <button
        type="button"
        className="mt-6 h-12 w-full rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-accent"
      >
        Proceed to checkout
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        Secure checkout · Free 30-day returns
      </p>
    </aside>
  );
}
