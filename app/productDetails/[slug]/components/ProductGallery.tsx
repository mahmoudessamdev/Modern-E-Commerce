"use client";

import Image from "next/image";
import { useState } from "react";

const VIEWS = [
  { label: "Full view", scale: 1 },
  { label: "Close up", scale: 1.45 },
  { label: "Detail", scale: 1.9 },
];

export default function ProductGallery({
  image,
  title,
}: {
  image: string;
  title: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <div className="flex gap-3 sm:w-20 sm:flex-col">
        {VIEWS.map((view, index) => (
          <button
            key={view.label}
            type="button"
            onClick={() => setActive(index)}
            aria-label={view.label}
            aria-pressed={active === index}
            className={`relative h-20 w-20 overflow-hidden rounded-xl bg-surface transition-all ${
              active === index ? "ring-2 ring-ink" : "hover:ring-1 hover:ring-line"
            }`}
          >
            <Image
              src={image}
              alt={`${title} — ${view.label}`}
              fill
              sizes="80px"
              className="object-contain p-1.5 transition-transform"
              style={{ transform: `scale(${view.scale})` }}
            />
          </button>
        ))}
      </div>

      <div className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-2xl bg-surface">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-contain p-8 transition-transform duration-300"
          style={{ transform: `scale(${VIEWS[active].scale})` }}
        />
      </div>
    </div>
  );
}
