import React, { useState } from 'react';
import './Navbar.css';

const links = ['Signup', 'About', 'Products', 'Pricing', 'Support'];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-navbar">
            <nav className="site-navbar__inner" aria-label="Main navigation">
                <a className="site-navbar__brand" href="#" aria-label="Zerodha home">
                    <img src="media/images/logo.svg" alt="Zerodha" />
                </a>

                <button
                    className={`site-navbar__toggle${menuOpen ? ' is-open' : ''}`}
                    type="button"
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <div
                    className={`site-navbar__menu${menuOpen ? ' is-open' : ''}`}
                    id="primary-navigation"
                >
                    <ul className="site-navbar__links">
                        {links.map((link) => (
                            <li key={link}>
                                <a href="#" onClick={() => setMenuOpen(false)}>{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
