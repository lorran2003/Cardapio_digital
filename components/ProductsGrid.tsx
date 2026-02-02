'use client';
import { useMemo } from "react";
import { products } from "../data/product";
import { category } from "../types/category";
import { ProductInterface } from "../types/product";
import { ProductCard } from "./ProductCard";

export function CategoryCarousel({ addToCartAction }: { addToCartAction: (product: ProductInterface) => void }) {

  const productsByCategory = useMemo(() => {
    const productsMap = new Map<string, ProductInterface[]>();

    Object.values(category).forEach(cat => {
      productsMap.set(cat, []);
    });

    products.forEach((product) => {
      const categoryProducts = productsMap.get(product.category);
      if (categoryProducts) {
        categoryProducts.push(product);
      }
    });

    return productsMap;
  }, []);

  if (products.length === 0) return (
    <h1 className="text-3xl font-bold text-white text-center">Nenhum produto encontrado!</h1>
  );

  return (
    <section
      className="container mx-auto px-4 md:px-6 bg-zinc-900"
    >

      {
        Array.from(productsByCategory).map(([key, value]) => (
          <div
            key={key}
            id={key}
            className="py-12 md:py-16"
            data-category={key}
          >

            <div className="flex items-center justify-center gap-5 mb-8">
              <div className="flex-1 h-1 bg-linear-to-r from-transparent via-yellow-400 to-transparent rounded-full"></div>
              <span className="text-2xl md:text-3xl max-md:max-w-48 font-bold text-zinc-50 text-center">
                {key.toUpperCase()}
              </span>
              <div className="flex-1 h-1 bg-linear-to-r from-transparent via-yellow-400 to-transparent rounded-full"></div>
            </div>

            <div className="space-y-2">
              {
                value.map((product) => (
                  <div key={product.id}>
                    <ProductCard
                      id={product.id}
                      description={product.description}
                      image={product.image}
                      name={product.name}
                      price={product.price}
                      category={product.category}
                      addCart={addToCartAction}
                    />
                  </div>
                ))
              }
            </div>


          </div>
        ))
      }

    </section>
  )
}
