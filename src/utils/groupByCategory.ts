import type { Product } from "../types/product";

export function groupByCategory(
  products: Product[],
): Record<string, Product[]> {
  return products.reduce<Record<string, Product[]>>((acc, product) => {
    const category = product.category;

    if (!acc[category]) {
      acc[category] = [];
    }

    // Push the current product into its category array
    acc[category].push(product);

    return acc;
  }, {});
}
