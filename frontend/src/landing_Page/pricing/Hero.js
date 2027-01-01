
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <div className="container pricing-container">

      {/* Pricing Heading */}
      <div className="row pricing-heading text-center">
        <div className="col-12">
          <h1>Pricing</h1>
          <h3 className="text-muted fs-5 mt-3">
            Free equity investments and flat ₹20 intraday and F&O trades
          </h3>
        </div>
      </div>

      {/* Pricing Features */}
      <div className="row pricing-features">

        {/* First Column */}
        <div className="col-md-4 pricing-card text-center">
          <img
            src="media/images/pricingEquity.svg"
            alt="Equity delivery"
          />
          <h2>Free equity delivery</h2>
          <p>
            All equity delivery investments (NSE, BSE), are absolutely free
            — ₹0 brokerage.
          </p>
        </div>

        {/* Second Column */}
        <div className="col-md-4 pricing-card text-center">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday trades"
          />
          <h2>Intraday and F&O trades</h2>
          <p>
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
          </p>
        </div>

        {/* Third Column */}
        <div className="col-md-4 pricing-card text-center">
          <img
            src="media/images/pricingEquity.svg"
            alt="Direct mutual funds"
          />
          <h2>Free direct MF</h2>
          <p>
            All direct mutual fund investments are absolutely free
            — ₹0 commissions and DP charges.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;
