import type { Product } from "../types/product";

export const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="m-2 bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="bg-gray-200 p-4">
        <img
          className="w-full h-52 object-contain"
          src={product.thumbnail}
          alt={product.title}
        />
      </div>

      <div className="p-3">
        <span className="text-[11px] font-semibold text-gray-600 uppercase">
          {product.brand ? product.brand : ""}
        </span>
        <p className="text-base font-medium">{product.title}</p>
        {product.stock < 10 && (
          <div className="text-xs text-red-500">Low stock</div>
        )}
      </div>
      <div className="flex justify-between items-center px-3 pb-3">
        <p className="text-green-700 font-semibold">
          {"$" + product.price.toFixed(2)}
        </p>
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span aria-hidden="true">★</span>
          <span>{product.rating.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
};
