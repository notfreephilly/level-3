import './CtaOne.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'



export const CtaOne = () => {
    return (
        <>
            <div className="cta-one-container">
                <div className="cta-one-top">
                    <div id="cta-one-card">
                        <img src="" alt="" />
                        <h3 id='card-title'>Become a Dasher</h3>
                        <p>As a delivery driver, make money and work on your schedule. Sign up in minutes.</p>
                        <button>Start earning <FontAwesomeIcon icon={faArrowRight} /></button>
                    </div>

                    <div id="cta-one-card">
                        <img src="" alt="" />
                        <h3 id='card-title'>Become a Merchant</h3>
                        <p>Attract new customers and grow sales, starting with 0% commissions for up to 30 days.</p>
                        <button>Sign up for DoorDash <FontAwesomeIcon icon={faArrowRight} /></button>
                    </div>

                    <div id="cta-one-card">
                        <img src="" alt="" />
                        <h3 id='card-title'>Get the best DoorDash experience</h3>
                        <p>Experience the best your neighborhood has to offer, all in one app.</p>
                        <button>Get the app <FontAwesomeIcon icon={faArrowRight} /></button>
                    </div>

                </div>
            </div>

        </>
    )
}

