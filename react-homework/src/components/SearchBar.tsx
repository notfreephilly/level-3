import type { ChangeEventHandler } from "react"


/*
- input field
    - grab value on change
    - filter ProductGrid as user types ( useState + .filter() )
    - filter displays product cards that match input values
    - if no match, display the EmptyState card
    - search is case-sensitve

- description for how many products match the search
    - get the total of all products
    - get the total of matching products
*/

export const SearchBar = ({ value, setValue, totalCount, matchCount }: { value: string, setValue: (text: string) => void, totalCount: number, matchCount: number }) => {


    const handleSearch: ChangeEventHandler<HTMLInputElement> = (event) => {
        setValue(event.target.value)
    }


    return (
        <div>
            <input
                placeholder="Find what you're looking for here"
                type="text"
                value={value}
                onChange={handleSearch}
                className="w-full mt-4 mb-1 p-3 bg-white dark:bg-gray-700 dark:text-gray-400 font-semibold rounded-lg outline-green-400"
            />
            <p className="ml-2 text-gray-600 font-semibold">Showing {matchCount} of {totalCount} products</p>
        </div>
    )
}