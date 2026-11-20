"use client";

import { Minus, Plus } from "react-feather";

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex h-11 items-center justify-between rounded-full border border-line bg-white px-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
        className="grid h-7 w-7 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
      >
        <Minus size={15} />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Increase quantity"
        className="grid h-7 w-7 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
