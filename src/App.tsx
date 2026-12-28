// import { ProductGrid } from "./components/ProductGrid";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { products } from "./data/products";
import { ProductSection } from "./components/ProductSection";
import { EmptyState } from "./components/EmptyState";
import { StatsBar } from "./components/StatsBar";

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
      <main className="p-10 bg-gray-100">
        <StatsBar products={products} />
        {/* <ProductGrid products={products} /> */}
        <ProductSection products={products} />
        <EmptyState products={products} />
      </main>
      <Footer companyName="SummitGear Market" />
    </>
  );
}

export default App;
