import './Hero.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export const Hero = () => {
    return (
        <>
            <div className="img-container">
                <img src="src/assets/nrd-D6Tu_L3chLE-unsplash.jpg" alt="vegetables" />

                <div className="overlay-txt">
                    <div className="cta-bar">
                        <h2>DOORDASH</h2>
                        <div className="cta-btns">
                            <button id='sign-in-btn'>Sign In</button>
                            <button id='sign-up-btn'>Sign Up</button>
                        </div>
                    </div>

                    <div className="hero-container">
                        <div className="hero">
                            <h2>DOORDASH</h2>
                            <h1>0$ DELIVERY FEE ON FIRST ORDER</h1>
                            <p>Other fees apply</p>
                        </div>


                        <div className="search-container">
                            <input type="search" id='search-input' placeholder='Enter delivery address' aria-label='Search' />
                            <button type='button' id='search-btn'><FontAwesomeIcon icon={faArrowRight} /></button>
                            <div>
                                <button>Sign in for saved address</button>
                                <button>Use current location</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}


export const HeroTwo = () => {
    return (
        <>
            <div className="container-two">
                <h2>Get grocery and convenience store essentials</h2>
                <h5>Grocery delivery, exactly how you want it.</h5>
                <p>Shop from home and fill your cart with fresh produce, frozen entrees, deli delights and more.</p>
                <button>Shop Groceries</button>
            </div>
        </>
    )
}