import type { Product } from "../types/product";
import { ProductGrid } from "./ProductGrid";

export const EmptyState = ({ products }: { products: Product[] }) => {
  const luxuryProducts = products.filter((product) => product.price > 5000);
  return (
    <>
      <h1 className="p-5 bg-gray-100 font-bold text-3xl">
        Luxury (over $5,000)
      </h1>

      {luxuryProducts.length === 0 ? (
        <div className="p-10 flex flex-col items-center justify-center text-center border-2 border-gray-400 border-dashed rounded-lg">
          <p className="text-xl font-bold ">No products here yet</p>
          <span className="text-lg font-light text-gray-600">
            Nothing matches this section. Check back soon!
          </span>
        </div>
      ) : (
        <ProductGrid products={luxuryProducts} />
      )}
    </>
  );
};
