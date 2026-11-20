import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import CartView from "./components/CartView";

export const metadata: Metadata = {
  title: "Your cart",
};

export default function CartPage() {
  return (
    <div className="container-shop pt-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1 className="heading-display mt-6 text-4xl">Your cart</h1>
      <CartView />
    </div>
  );
}
