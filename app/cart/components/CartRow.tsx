"use client";

import Image from "next/image";
import { Trash2 } from "react-feather";
import QuantitySelector from "@/app/components/QuantitySelector";
import { useCart, type CartItem } from "@/app/components/CartProvider";
import { formatPrice } from "@/lib/product-utils";

export default function CartRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex flex-wrap items-center gap-4 py-5 sm:flex-nowrap sm:gap-5">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface sm:h-28 sm:w-28">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="112px"
          className="object-contain p-2"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="line-clamp-2-shop text-sm font-bold sm:text-base">{item.title}</h2>
        <p className="mt-1 text-xs text-muted">
          {item.size && <>Size: {item.size}</>}
          {item.size && item.color && <span className="mx-1.5">·</span>}
          {item.color && <>Color: {item.color}</>}
        </p>
        <p className="mt-2 text-base font-bold">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>

      <QuantitySelector
        value={item.quantity}
        onChange={(value) => updateQuantity(item.id, item.size, value)}
      />

      <button
        type="button"
        onClick={() => removeItem(item.id, item.size)}
        aria-label={`Remove ${item.title} from cart`}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-accent"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
