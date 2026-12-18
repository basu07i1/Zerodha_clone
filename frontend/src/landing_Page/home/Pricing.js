import React from 'react';
import './Pricing.css';

function Pricing() {
    return (
        <section className="pricing-section">
            <div className="pricing-layout">

                <div className="pricing-content">
                    <h1>Unbeatable Pricing</h1>
                    <p>
                        We pioneered the concept of discount broking and price
                        transparency in India. Flat fees and no hidden charges.
                    </p>
                     <a href=''classname='mx-5'>See Pricing  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>

                <div className="pricing-cards">

                    <div className="pricing-card p-2">
                        <h1>₹0</h1>
                        <p>Free equity delivery and direct mutual funds</p>
                    </div>

                    <div className="pricing-card p-2">
                        <h1>₹20</h1>
                        <p>Intraday and F&O</p>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Pricing;
