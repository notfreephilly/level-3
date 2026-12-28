import type { Product } from "../types/product";

function groupByCategory(products: Product[]): Record<string, Product[]> {
    return products.reduce<Record<string, Product[]>>((acc, curr) => {
        const category = curr.category;

        if (acc[category] === undefined) {
            acc[category] = []
        }
        acc[category].push(curr)

        return acc;
    }, {})
}

export default groupByCategory;
