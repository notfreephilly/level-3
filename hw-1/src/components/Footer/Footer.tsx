import './Footer.css'

export const Footer = () => {
    return (
        <>
            <div className="container">

                <div className="top-info">
                    <h5>Popular Categories</h5>
                    <a href="">Reserve a Table</a>
                </div>


                <div className="middle-info">
                    <div className="info">
                        <h5>Get to Know Us</h5>
                        <div className="info-links">
                            <ul>
                                <li><a href="">About Us</a></li>
                                <li><a href="">Careers</a></li>
                                <li><a href="">Investors</a></li>
                            </ul>
                        </div>
                    </div>


                    <div className="info">
                        <h5>Let Us Help You</h5>
                        <div className="info-links">
                            <ul>
                                <li><a href="">Account Details</a></li>
                                <li><a href="">Order History</a></li>
                                <li><a href="">Help</a></li>
                            </ul>
                        </div>
                    </div>


                    <div className="info">
                        <h5>Doing Business</h5>
                        <div className="info-links">
                            <ul>
                                <li><a href="">Become a Dasher</a></li>
                                <li><a href="">DoorDash Merchant</a></li>
                                <li><a href="">Get Dashers for Deliveries</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="bottom-info">
                    <ul>
                        <li><a href="">Terms of Service</a></li>
                        <li><a href="">Privacy</a></li>
                        <li><a href="">Delivery Locations</a></li>
                        <li><a href="">Do Not Sell or Share my Personal Information</a></li>
                        <li><a href="">2026 DoorDash</a></li>
                    </ul>
                </div>

            </div>

        </>
    )
}