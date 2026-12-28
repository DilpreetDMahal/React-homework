import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

export const ProductGrid = ({ products }: { products: Product[] }) => {
  return (
    <div className="bg-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
      {products.map((product) => {
        return <ProductCard key={product.id} product={product} />;
      })}
    </div>
  );
};
