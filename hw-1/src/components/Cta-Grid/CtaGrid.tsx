import './CtaGrid.css'

export const CtaGrid = () => {
    return (
        <>
            <div className="container">
                <div className="heading">
                    <h3>Helping you with to-dos and gifting</h3>
                </div>

                <div className="grid-cards">

                    <div id="card">
                        <h2>Beauty essentials from top brands</h2>
                        <p>Get all your beauty and self-care needs delivered at home or on-the-go
                        </p>
                        <button>Shop Beauty</button>
                    </div>

                    <div id="card">
                        <h2>Flowers for any occasion
                        </h2>
                        <p>Shop hand-picked and thoughtfully-arranged blooms from florists near you.
                        </p>
                        <button>Send Flowers</button>
                    </div>

                    <div id="card">
                        <h2>Restock the minibar</h2>
                        <p>Hosting a get-together or need or need a special cocktail ingredient? Get liquor, beer, mixers, champagne and wine delivered fast.*
                        </p>
                        <button>Shop Alcohol</button>
                        <p id="age-notice">*Must be 21+. Enjoy responsibly.
                        </p>
                    </div>

                    <div id="card">
                        <h2>What your pets need, and want
                        </h2>
                        <p>Finally, something cat people and dog people agree on — pet supplies delivery. Shop pet food, chew toys, and even costumes.
                        </p>
                        <button>Get Pet Supplies</button>
                    </div>
                </div>

            </div>

        </>
    )
}