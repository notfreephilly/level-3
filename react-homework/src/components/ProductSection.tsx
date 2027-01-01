import type { Product } from "../types/product"
import { ProductGrid } from "./ProductGrid"




export const ProductSection = ({ products, title, favorites, toggleFavorite }: { products: Product[], title: string, favorites: number[], toggleFavorite: (id: number) => void }) => {

    return (
        <div className="flex flex-col mt-8">
            <div>
                <h1 className="text-[1.4rem] font-extrabold">{title.charAt(0).toUpperCase() + title.slice(1)} <span className="text-lg font-medium">({products.length})</span></h1>
            </div>

            <div>
                <ProductGrid products={products} favorites={favorites} toggleFavorite={toggleFavorite} />
            </div>
        </div>
    )
}