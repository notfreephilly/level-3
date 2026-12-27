
import { products } from "./data/products";
import { ProductGrid } from "./components/ProductGrid";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

function App() {



  return (
    <>
      <main className="min-h-screen bg-gray-50 p-8 antialiased">
        <Navbar />
        <ProductGrid products={products} />
        <Footer name="SummitGear Market" />
      </main>


    </>

  );
}

export default App;
