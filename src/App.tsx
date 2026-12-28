// import { ProductGrid } from "./components/ProductGrid";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { products } from "./data/products";
import { ProductSection } from "./components/ProductSection";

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
      {/* <ProductGrid products={products} /> */}
      <ProductSection products={products} />
      <Footer companyName="SummitGear Market" />
    </>
  );
}

export default App;
