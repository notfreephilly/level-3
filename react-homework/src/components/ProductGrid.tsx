import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";



export const ProductGrid = ({ products }: { products: Product[] }) => {


    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 mt-8">
            {products.map((product) => {
                return <ProductCard key={product.id} product={product} />
            })}
        </div>
    )
}



