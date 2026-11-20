"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag } from "react-feather";
import { useCart } from "@/app/components/CartProvider";
import CartRow from "./CartRow";
import OrderSummary from "./OrderSummary";

export default function CartView() {
  const { items, count, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mt-12 grid place-items-center rounded-3xl border border-line bg-surface/50 px-6 py-20 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-white">
          <ShoppingBag size={28} strokeWidth={1.5} />
        </div>
        <h2 className="mt-5 text-xl font-bold">Your cart is empty</h2>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Looks like you haven&apos;t added anything yet. Explore the catalogue and
          find something you love.
        </p>
        <Link
          href="/category"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          Start shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
      <div>
        <div className="hidden grid-cols-[1fr_auto_auto_auto] gap-5 border-b border-line px-5 pb-3 text-xs font-semibold uppercase tracking-wide text-muted sm:grid">
          <span>Product</span>
          <span className="w-[130px] text-center">Quantity</span>
          <span className="w-10" />
        </div>
        <div className="divide-y divide-line rounded-2xl border border-line px-5">
          {items.map((item) => (
            <CartRow key={`${item.id}-${item.size ?? ""}`} item={item} />
          ))}
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="mt-5 text-sm font-semibold text-muted underline underline-offset-4 transition-colors hover:text-accent"
        >
          Clear cart
        </button>
      </div>

      <OrderSummary subtotal={subtotal} count={count} />
    </div>
  );
}
