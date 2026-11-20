export type ProductRating = {
  rate: number;
  count: number;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductSlug(product: Product): string {
  return slugify(product.title);
}

/** Local mirror of the Fake Store image, so images load without the remote API. */
export function productImage(product: Product): string {
  return `/images/products/${product.id}.png`;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function formatCategory(category: string): string {
  if (category === "jewelery") return "Jewelry";
  return category.replace(/\b\w/g, (letter) => letter.toUpperCase());
}
