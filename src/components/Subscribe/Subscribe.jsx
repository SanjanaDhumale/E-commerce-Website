import React from "react";
import './Subscribe.css'

const Subscribe = () => {
    return (
        <div className="newsLatter">
            <h1>Get Exclusive Offers on Your Email</h1>
            <p>Subscribe to our NewsLatter and stay updated </p>
            <div>
                <input type="email" placeholder="Enter Your Email" />
                <button>Subscribe</button>
            </div>

        </div>
    )
}

export default Subscribe