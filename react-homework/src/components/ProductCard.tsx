import type { Product } from "../types/product"

export type ProductCardProps = {
    product: Product;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}


export const ProductCard = ({ product, isFavorite, onToggleFavorite }: ProductCardProps) => {
    const { thumbnail, brand, title, price, rating, stock } = product

    // const inStock = stock > 10
    // const lowStock = stock < 10

    const favoriteIcon = isFavorite ? "♥" : "♡"

    return (
        <>
            <div className="flex min-w-0 flex-col overflow-hidden rounded-lg bg-white dark:bg-gray-700 shadow-lg hover:scale-105">
                <img src={thumbnail} alt={title} className="h-65 w-full bg-gray-100 dark:bg-gray-400 object-contain" />
                <button onClick={onToggleFavorite}>{favoriteIcon}</button>

                {/* Stock warning toggle */}
                <div className="flex flex-1 flex-col gap-1 p-4">
                    <p className={stock === 0 ? "text-red-600" : stock < 10 ? "text-yellow-700" : "text-green-700"}>
                        {stock === 0 ? "Out of stock" : stock < 10 ? "Low stock" : "In stock"}
                    </p>

                    {brand && <h4 className="text-gray-600 dark:text-gray-400">{brand}</h4>}
                    <h3 className="wrap-anywhere font-extrabold">{title}</h3>

                    <div className="mt-auto flex flex-wrap justify-between gap-2 pt-3">
                        <p className="text-green-500 font-bold">${price.toFixed(2)}</p>
                        <span className="inline-flex items-center gap-1 text-gray-500">
                            <span className="text-amber-300">★</span>
                            {rating}
                        </span>
                    </div>
                </div>

                {/* <div className="flex flex-col gap-0.5">
                    <div id="headings" className="mt-1 p-2">
                        <h4 className="text-gray-600">{brand}</h4>
                        <h3 className="font-extrabold">{title}</h3>
                    </div>
                    <div id="price-rating" className="flex justify-between p-2">
                        <p className="text-green-500">${price.toFixed(2)}</p>
                        <span className="text-gray-400">{rating}</span>
                    </div>
                </div> */}
            </div>
        </>

    )
}