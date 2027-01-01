import { useState } from "react";
import { products } from "./data/products";
// import { ProductGrid } from "./components/ProductGrid";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ProductSection } from './components/ProductSection';
import { StatsBar } from "./components/StatsBar";
import groupByCategory from "./utils/groupByCategory";
import { SearchBar } from "./components/SearchBar";
import { EmptyState } from "./components/EmptyState";

function App() {
  // hook for search bar
  const [text, setText] = useState("")

  // state for theme toggle / using a union type
  const [theme, setTheme] = useState<"light" | "dark">("light")

  // state for favorites
  const [favorites, setFavorites] = useState<number[]>([])

  /* 
  * toggleFavorite description:
  * - Flip one product's favorite status
  * - If its ID is already in the favorites array, remove it
  * - otherwise, add it
  */
  const toggleFavorite = (id: number) => {
    // get the most recent favorites array
    setFavorites((prev) => {
      if (prev.includes(id)) {
        // remove the ID if it's already there
        return prev.filter((favoriteID) => id !== favoriteID)
      }

      // copy existing IDs into new array, add id at the end
      return [...prev, id]
    })
  }




  // filtered arrays
  // const filteredDeals = products.filter((product) => {
  //   return product.price < 20
  // })

  // const filteredTopRated = products.filter((product) => {
  //   return product.stock > 0 && product.rating >= 4.5
  // })

  // const filteredFurniture = products.filter((product) => {
  //   return product.category.toLowerCase() === "furniture"
  // })

  // const filteredLuxury = products.filter((product) => {
  //   return product.price > 5000


  const totalProducts = products.length

  const filteredProducts = products.filter((product) => {
    const title = product.title

    if (title.toLowerCase().includes(text.toLowerCase())) {
      return product;
    }
  })




  const groupedProducts = groupByCategory(filteredProducts)

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100 p-8 antialiased">
        <Navbar
          theme={theme}
          setTheme={setTheme}
          favoriteCount={favorites.length}
        />
        <StatsBar products={products} />

        <SearchBar
          value={text}
          setValue={setText}
          totalCount={totalProducts}
          matchCount={filteredProducts.length}
        />

        {filteredProducts.length === 0 ? (
          <EmptyState message="No matches found" />
        ) : (<>
          <h1 className="font-bold text-[1.8rem] mt-2">Shop by category</h1>
          {Object.entries(groupedProducts).map(([category, categoryProducts]) => {
            return <ProductSection title={category} products={categoryProducts} key={category} favorites={favorites} toggleFavorite={toggleFavorite} />
          })}
        </>)}


        {/* <ProductGrid products={products} /> */}
        {/* // <ProductSection title="Deals Under $20" products={filteredDeals} />
        // <ProductSection title="Top Rated" products={filteredTopRated} />
        // <ProductSection title="Furniture" products={filteredFurniture} />
        // <ProductSection title="Luxury (over $5,000)" products={filteredLuxury} /> */}
        <Footer name="SummitGear Market" />
      </main>


    </div>

  );
}

export default App;
