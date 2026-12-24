import type { Product } from "../types/product"


export const ProductCard = ({ product }: { product: Product }) => {
    const { thumbnail, brand, title, price, rating } = product


    return (
        <>
            <div className="w-70 h-100 border-solid shadow-lg m-4 rounded-lg">
                <img src={thumbnail} alt="product thumbnail" className="bg-gray-100 w-" />
                <div className="flex flex-col justify-between gap-0.5">
                    <div id="headings" className="mt-1 p-2">
                        <h4 className="text-gray-600">{brand}</h4>
                        <h3 className="font-extrabold">{title}</h3>
                    </div>
                    <div id="price-rating" className="flex justify-between p-2">
                        <p className="text-green-500">${price.toFixed(2)}</p>
                        <span className="text-gray-400">{rating}</span>
                    </div>
                </div>
            </div>
        </>

    )
}