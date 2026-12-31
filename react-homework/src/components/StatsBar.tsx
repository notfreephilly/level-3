import type { Product } from "../types/product"

export const StatsBar = ({ products }: { products: Product[] }) => {

    // reduced arrays
    const totalUnits = products.reduce((acc, curr) => acc + curr.stock, 0);

    const totalValue = products.reduce((acc, curr) => acc + (curr.price * curr.stock), 0).toFixed(2);

    const averageRating = products.reduce((acc, curr) => acc + curr.rating, 0) / products.length

    const lowStockNumber = products.reduce((acc, curr) => {
        const lowStock = curr.stock > 0 && curr.stock < 10

        if (lowStock) {
            return acc + 1
        }

        return acc
    }, 0)



    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 mt-4 text-center">
            {/* units in stock */}
            <div className="rounded-lg bg-white dark:bg-gray-700 shadow-lg p-3">
                <h4 className="text-sm font-extrabold text-gray-400 dark:text-gray-400">UNITS IN STOCK</h4>
                <span className="font-extrabold text-lg">{totalUnits}</span>
            </div>

            {/* inventory value */}
            <div className="rounded-lg bg-white dark:bg-gray-700 shadow-lg p-3">
                <h4 className="text-sm font-extrabold text-gray-400 dark:text-gray-400">INVENTORY VALUE</h4>
                <span className="font-extrabold text-lg">${totalValue}</span>
            </div>

            {/* average rating */}
            <div className="rounded-lg bg-white dark:bg-gray-700 shadow-lg p-3">
                <h4 className="text-sm font-extrabold text-gray-400 dark:text-gray-400">AVERAGE RATING</h4>
                <span className="font-extrabold text-lg">★ {averageRating.toFixed(1)}</span>
            </div>

            {/* low stock */}
            <div className="rounded-lg bg-white dark:bg-gray-700 shadow-lg p-3">
                <h4 className="text-sm font-extrabold text-gray-400 dark:text-gray-400">LOW STOCK</h4>
                <span className="font-extrabold text-lg text-red-500">{lowStockNumber} products</span>
            </div>
        </div>
    )
}