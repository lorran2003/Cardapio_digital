'use client';
import { Cart } from "../components/Cart";
import { Category } from "../components/Category";
import { Header } from "../components/Header";
import Hero from "../components/Hero";
import { CategoryCarousel } from "../components/ProductsGrid";
import { useCart } from "../hooks/useCart";
import { Footer } from "../components/Footer";

export default function Home() {
  const cart = useCart();

  return (
    <>
      <Header itemCount={cart.itemCount} setIsOpen={cart.setIsOpen} />
      <Hero />
      <main className="bg-zinc-900 min-h-screen pb-20">
        <Category />
        <CategoryCarousel addToCartAction={cart.addItem} />
      </main>
      <Footer />
      <Cart
        isOpen={cart.isOpen}
        onClose={() => cart.setIsOpen(false)}
        items={cart.items}
        total={cart.total}
        onUpdateQuantity={cart.updateQuantity}
        onRemoveItem={cart.removeItem}
      />
    </>
  );
}
