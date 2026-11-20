import Link from "next/link";
import { ArrowRight } from "react-feather";

export default function NotFound() {
  return (
    <div className="container-shop grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">
          404
        </p>
        <h1 className="heading-display mt-4 text-4xl sm:text-6xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted">
          We couldn&apos;t find the page you were looking for. It may have been
          moved or no longer exists.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          Back to home <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
