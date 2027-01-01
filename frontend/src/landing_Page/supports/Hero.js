
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="supportHero">

      <div className="support-header">
            <h4>Support Portal</h4>
            <a href="/support">Track Tickets</a>
          </div>


      <div className="support-layout">

        {/* LEFT COLUMN */}
        <div id="supportLeft">

          
          <h1>
            Search for an answer or browse help topics to create a ticket
          </h1>

          <input
            className="form-control"
            placeholder="Eg. how do I activate F&O"
          />

          <div className="supportLinks">
            <a href="/support">Track account opening</a>
            <a href="/support">Track segment activation</a>
            <a href="/support">Intraday margins</a>
            <a href="/support">Kite user manual</a>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div id="supportRight">

          <h1>Featured</h1>

          <ol>
            <li>
              <a href="/support">
                Current Takeovers and Delisting - January 2024
              </a>
            </li>

            <li>
              <a href="/support">
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>

        </div>

      </div>

    </section>
  );
}

export default Hero;
