import type { Product } from "../types/product";

export const StatsBar = ({ products }: { products: Product[] }) => {
  return (
    <div className="p-5 flex flex-row gap-5">
      <div className="p-6 basis-80 bg-white border-white rounded-md">
        <p className="text-sm font-bold text-gray-400">UNITS IN STOCK</p>
        <span className="text-3xl font-bold ">
          {products.reduce((sum, p) => sum + p.stock, 0)}
        </span>
      </div>
      <div className="p-6 basis-80 bg-white border-white rounded-md">
        <p className="text-sm font-bold text-gray-400">INVENTORY VALUE</p>
        <span className="text-3xl font-bold ">
          {"$" +
            products.reduce((sum, p) => sum + p.price * p.stock, 0).toFixed(2)}
        </span>
      </div>
      <div className="p-6 basis-80 bg-white border-white rounded-md">
        <p className="text-sm font-bold text-gray-400">AVERAGE RATING</p>
        <span className="text-3xl font-bold " aria-hidden="true">
          ★
        </span>
        <span className=" pl-1 text-3xl font-bold ">
          {products.length > 0
            ? (
                products.reduce((sum, p) => sum + p.rating, 0) / products.length
              ).toFixed(1)
            : "0.00"}
        </span>
      </div>
      <div className="p-6 basis-80 bg-white border-white rounded-md">
        <p className="text-sm font-bold text-gray-400">LOW STOCK</p>
        <span className="text-3xl font-bold text-orange-600">
          {products.filter((product) => product.stock < 10).length +
            " Products"}
        </span>
      </div>
    </div>
  );
};
