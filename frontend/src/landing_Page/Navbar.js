// import React, { useState } from 'react';
// import './Navbar.css';
// import {Link} from "react-router-dom";

// const links = [
//     {name:"Signup",path:"/signup"}, 
//     {name:"About", path:"/about"},
//     {name:"Products", path:"/product"},
//     {name:"Pricing", path: "/pricing"},
//     {name:"Support", path: "/support" }
// ];

// function Navbar() {
//     const [menuOpen, setMenuOpen] = useState(false);

//     return (
//         <header className="site-navbar">
//             <nav className="site-navbar__inner" aria-label="Main navigation">
//                 <Link className="site-navbar__brand" href="#" aria-label="Zerodha home">
//                     <img src="media/images/logo.svg" alt="Zerodha" />
//                 </Link>

//                 <button
//                     className={`site-navbar__toggle${menuOpen ? ' is-open' : ''}`}
//                     type="button"
//                     aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
//                     aria-expanded={menuOpen}
//                     aria-controls="primary-navigation"
//                     onClick={() => setMenuOpen(!menuOpen)}
//                 >
//                     <span />
//                     <span />
//                     <span />
//                 </button>

//                 <div
//                     className={`site-navbar__menu${menuOpen ? ' is-open' : ''}`}
//                     id="primary-navigation"
//                 >
//                     <ul className="site-navbar__links">
//                         {links.map((link) => (
//                             <li key={link.name}>
//                                 <link
//                                  to ={link.path}
//                                  onClick={() => setMenuOpen(false)}
//                                  >
//                                     {link.name}
//                                     </link>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>
//             </nav>
//         </header>
//     );
// }

// export default Navbar;

import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const links = [
    { name: 'Signup', path: '/signup' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/product' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Support', path: '/support' }
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-navbar">
            <nav className="site-navbar__inner" aria-label="Main navigation">

                {/* Logo */}
                <Link
                    className="site-navbar__brand"
                    to="/"
                    aria-label="Zerodha home"
                    onClick={() => setMenuOpen(false)}
                >
                    <img src="media/images/logo.svg" alt="Zerodha" />
                </Link>

                {/* Mobile Menu Button */}
                <button
                    className={`site-navbar__toggle${menuOpen ? ' is-open' : ''}`}
                    type="button"
                    aria-label={
                        menuOpen
                            ? 'Close navigation menu'
                            : 'Open navigation menu'
                    }
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                {/* Navigation Menu */}
                <div
                    className={`site-navbar__menu${menuOpen ? ' is-open' : ''}`}
                    id="primary-navigation"
                >
                    <ul className="site-navbar__links">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

            </nav>
        </header>
    );
}

export default Navbar;
