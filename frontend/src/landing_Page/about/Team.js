import React from "react";
import "./Team.css";

function Team() {
  return (
    <div className="container team-container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="team-heading">People</h1>
      </div>

      <div
        className="team-content"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="team-image"
          />
          <h4 className="team-name">Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
         s
        <div className="team-designation">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="#">Homepage</a> / 
            <a href="#">TradingQnA</a> /{" "}
            <a href="#">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;