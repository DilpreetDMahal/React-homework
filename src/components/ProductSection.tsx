import type { Product } from "../types/product";
import { ProductGrid } from "./ProductGrid";

export const ProductSection = ({ products }: { products: Product[] }) => {
  return (
    <div>
      <h1 className="p-5 bg-gray-100 font-bold text-3xl">Deals under $20</h1>
      <ProductGrid
        products={products.filter((product) => product.price < 20)}
      />
      <h1 className="p-5 bg-gray-100 font-bold text-3xl">Top Rated</h1>
      <ProductGrid
        products={products.filter(
          (product) => product.stock != 0 && product.rating >= 4.5,
        )}
      />
      <h1 className="p-5 bg-gray-100 font-bold text-3xl">Furniture</h1>
      <ProductGrid
        products={products.filter(
          (product) => product.category === "furniture",
        )}
      />
    </div>
  );
};
