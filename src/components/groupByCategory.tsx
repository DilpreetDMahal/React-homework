import { groupByCategory } from "../utils/groupByCategory";
import type { Product } from "../types/product";
import { ProductGrid } from "./ProductGrid";

export const GroupByCategory = ({ products }: { products: Product[] }) => {
  return Object.entries(groupByCategory(products)).map((c) => {
    return (
      <div>
        <div className="flex items-center gap-1">
          <span className="bg-gray-100 font-bold text-3xl ">
            {c[0][0].toUpperCase() + c[0].slice(1)}
          </span>
          <span className="self-end text-sm text-gray-700">{`(${c[1].length})`}</span>
        </div>

        <ProductGrid products={c[1]} />
      </div>
    );
  });
};
