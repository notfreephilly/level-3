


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

export const SearchBar = ({ value, setValue }: { value: string, setValue: (text: string) => void }) => {


    const handleSearch = (event) => {
        setValue(event.target.value)
    }



    return (
        <div>
            <input
                placeholder="Find what you're looking for here"
                type="text"
                value={value}
                onChange={handleSearch}
            />
            <p>Showing x of x products</p>
        </div>
    )
}