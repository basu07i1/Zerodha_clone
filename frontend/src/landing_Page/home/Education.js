   

import React from 'react';
import './Education.css';

function Education() {
    return (
        <section className="education-section">
            <div className="education-layout">

                {/* Left Side - Education Image */}
                <div className="education-image">
                    <img
                        src="/media/images/education.svg"
                        alt="Stock market education"
                    />
                </div>

               

                {/* Right Side - Education Content */}
                <div className="education-content">

                    <h1>Free and open market education</h1>

                    {/* Varsity */}
                    <div className="education-item">
                        <p>
                            Varsity, the largest online stock market education
                            book in the world, covering everything from the
                            basics to advanced trading.
                        </p>

                        <a href="https://zerodha.com/varsity/">
                            Varsity
                            <i className="fa fa-long-arrow-right"></i>
                        </a>
                    </div>

                    {/* Trading Q&A */}
                    <div className="education-item">
                        <p className='mt-5'>
                            Trading Q&A, the most active trading and investment
                            community in India for all your market-related queries.
                        </p>

                        <a href="https://tradingqna.com/">
                            Trading Q&A
                            <i className="fa fa-long-arrow-right"></i>
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Education;
