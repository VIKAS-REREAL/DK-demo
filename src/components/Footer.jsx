/**
 * Footer Component
 * Purpose: Consistent footer across all pages with theme toggle + color palette selector
 * Business Reason: Provide navigation links and brand reinforcement
 * UX: Dark themed footer with subtle stretch effect, 3-mode theme toggle, and 5-color palette picker
 */

import { Link } from 'react-router-dom';
import { LuSun, LuMoon, LuMonitor } from 'react-icons/lu';
import '../styles/Footer.css';

const COLOR_PALETTES = [
    {
        id: 'green',
        label: 'Forest Green',
        swatch: 'linear-gradient(135deg, #386641 50%, #6a994e 50%)',
        dot: '#386641',
    },
    {
        id: 'blue',
        label: 'Ocean Blue',
        swatch: 'linear-gradient(135deg, #1565c0 50%, #42a5f5 50%)',
        dot: '#1565c0',
    },
    {
        id: 'orange',
        label: 'Warm Orange',
        swatch: 'linear-gradient(135deg, #e65100 50%, #ff9800 50%)',
        dot: '#e65100',
    },
    {
        id: 'black',
        label: 'Monochrome',
        swatch: 'linear-gradient(135deg, #111111 50%, #888888 50%)',
        dot: '#111111',
    },
    {
        id: 'pink',
        label: 'Blush Pink',
        swatch: 'linear-gradient(135deg, #c2185b 50%, #f48fb1 50%)',
        dot: '#c2185b',
    },
];

function Footer({ theme, themeMode, setThemeMode, colorPalette, setColorPalette }) {
    const currentYear = new Date().getFullYear();

    const handleThemeChange = (mode) => {
        setThemeMode(mode);
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-brand">
                        <div className="footer-brand-header">
                            <img
                                src="/main_logo.svg"
                                alt="MAHAKALI Logo"
                                className="footer-logo"
                            />
                            <img
                                src="/Main_logo_word.svg"
                                alt="MAHAKALI Eco Clean Solution"
                                className="footer-wordmark"
                            />
                        </div>
                        <p className="footer-description">
                            The definitive standard in hygiene supply for the Indian commercial sector.
                            Suppliers of DK brand excellence to premium hotels, restaurants, and wholesalers.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4>Navigation</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info + Controls */}
                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul className="footer-links">
                            <li>7227888019</li>
                            <li>dkproducts19@gmail.com</li>
                            <li>Ahmedabad, Gujarat</li>
                        </ul>

                        {/* Single Theme Toggle Button */}
                        <div className="theme-toggle-wrapper">
                            <button
                                className="theme-toggle-btn"
                                onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
                                aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}
                            >
                                {themeMode === 'light' ? (
                                    <>
                                        <LuMoon size={18} />
                                        <span>Go Dark</span>
                                    </>
                                ) : (
                                    <>
                                        <LuSun size={18} />
                                        <span>Go Light</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>



                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p>&copy; {currentYear} MAHAKALI Eco Clean Solution. Brand: DK.</p>
                    <p>Crafted in Ahmedabad, Gujarat</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
