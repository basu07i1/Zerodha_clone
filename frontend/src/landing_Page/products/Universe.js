
import React from "react";
import "./Universe.css";

function Universe() {
  return (
    <div className="universe-container">

      <div className="universe-heading">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further
          with our partner platforms
        </p>
      </div>

      <div className="universe-grid">

        <div className="universe-item">
          <img src="media/images/smallcaseLogo.png" alt="smallcase" />
          <p>Thematic investment platform</p>
        </div>

        <div className="universe-item">
          <img src="media/images/streakLogo.png" alt="Streak" />
          <p>Algo & strategy platform</p>
        </div>

        <div className="universe-item">
          <img src="media/images/sensibullLogo.svg" alt="Sensibull" />
          <p>Options trading platform</p>
        </div>

        <div className="universe-item">
          <img src="media/images/zerodhaFundhouse.png" alt="Zerodha Fund House" />
          <p>Asset management</p>
        </div>

        <div className="universe-item">
          <img src="media/images/goldenpiLogo.png" alt="GoldenPi" />
          <p>Bonds trading platform</p>
        </div>

        <div className="universe-item">
          <img src="media/images/dittoLogo.png" alt="Ditto" />
          <p>Insurance</p>
        </div>

      </div>

      <div className="signup-section">
        <button className="signup-btn">Signup Now</button>
      </div>

    </div>
  );
}

export default Universe;
