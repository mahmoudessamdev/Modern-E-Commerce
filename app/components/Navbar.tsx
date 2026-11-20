"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronRight, Menu, Search, ShoppingBag, User, X } from "react-feather";
import { useCart } from "./CartProvider";

const NAV_LINKS = [
  { label: "Shop", href: "/category" },
  { label: "On Sale", href: "/category" },
  { label: "New Arrivals", href: "/category" },
  { label: "Brands", href: "/category" },
];

export default function Navbar() {
  const { count } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/category?search=${encodeURIComponent(trimmed)}` : "/category");
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="bg-ink text-white">
        <div className="container-shop flex h-8 items-center justify-center text-[11px] font-medium tracking-wide sm:text-xs">
          <span>Free shipping for orders over $150</span>
          <Link href="/category" aria-label="Shop now">
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>

      <div className="container-shop flex h-[68px] items-center gap-6">
        <Link href="/" className="shrink-0 text-[22px] font-black tracking-[-0.06em]">
          SHOP<span className="text-accent">.</span>CO
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`whitespace-nowrap text-sm transition-colors hover:text-accent ${
                pathname === link.href ? "font-bold text-ink" : "text-[#333]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="relative ml-auto hidden w-full max-w-[300px] md:block">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="site-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products..."
            className="h-10 w-full rounded-full bg-surface pl-10 pr-4 text-sm outline-none placeholder:text-muted focus:ring-1 focus:ring-ink"
          />
        </form>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <Link
            href="/cart"
            aria-label={`Cart with ${count} item${count === 1 ? "" : "s"}`}
            className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-surface"
          >
            <ShoppingBag size={21} strokeWidth={1.8} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            aria-label="Account"
            className="hidden h-10 w-10 place-items-center rounded-full transition-colors hover:bg-surface sm:grid"
          >
            <User size={21} strokeWidth={1.8} />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-surface lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="container-shop flex flex-col gap-1 py-4">
            <form onSubmit={submitSearch} className="relative mb-2 md:hidden">
              <label htmlFor="mobile-search" className="sr-only">
                Search products
              </label>
              <Search
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                id="mobile-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products..."
                className="h-11 w-full rounded-full bg-surface pl-10 pr-4 text-sm outline-none placeholder:text-muted focus:ring-1 focus:ring-ink"
              />
            </form>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
