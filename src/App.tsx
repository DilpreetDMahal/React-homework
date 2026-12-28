// This is your storefront. Each ticket adds a piece to it.
// Start with tickets/day-1/1.1-product-type-and-card.md

import { ProductGrid } from "./components/ProductGrid";
import { products } from "./data/products";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

const nav = [
  {
    label: "Shop",
    href: "#",
  },
  {
    label: "Favourites",
    href: "#",
  },
  {
    label: "Cart",
    href: "#",
  },
];

function App() {
  return (
    <>
      <Navbar title="SummitGear Market" nav={nav} />
      <ProductGrid products={products} />
      <Footer companyName="SummitGear Market" />
    </>
  );
}

export default App;
