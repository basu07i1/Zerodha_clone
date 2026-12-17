import React from "react";
import "./Awards.css";

function Awards() {
  return (
    <div className="awards-container">
      <div className="awards-image">
        <img
          src="/media/images/largestBroker.svg"
          alt="Largest stock broker"
        />
      </div>

      <div className="awards-content">
        <h1>Largest stock broker in India</h1>

        <p className="awards-description">
          2+ million Zerodha clients contribute to over 15% of all retail
          order volumes in India daily by trading and investing in:
        </p>

        <div className="awards-lists">
          <ul>
            <li>Futures and Options</li>
            <li>Commodity derivatives</li>
            <li>Currency derivatives</li>
          </ul>

          <ul>
            <li>Stocks & IPOs</li>
            <li>Direct mutual funds</li>
            <li>Bonds and Govt. Securities</li>
          </ul>
        </div>

        <img
          className="press-logos"
          src="/media/images/pressLogos.png"
          alt="Press logos"
        />
      </div>
    </div>
  );
}

export default Awards;
