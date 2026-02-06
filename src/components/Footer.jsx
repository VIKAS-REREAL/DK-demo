/**
 * Footer Component
 * Purpose: Consistent footer across all pages with theme toggle
 * Business Reason: Provide navigation links and brand reinforcement
 * UX: Dark themed footer with subtle stretch effect and 3-mode theme toggle
 */

import { Link } from 'react-router-dom';
import { HiSun, HiMoon, HiDesktopComputer } from 'react-icons/hi';
import '../styles/Footer.css';

function Footer({ theme, themeMode, setThemeMode }) {
    const currentYear = new Date().getFullYear();

    // Handle theme mode change (light, dark, system)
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
                            <div className="footer-brand-text">
                                <h2>MAHAKALI</h2>
                                <p className="footer-brand-subtitle">Eco Clean Solution</p>
                            </div>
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

                    {/* Contact Info + Theme Toggle */}
                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul className="footer-links">
                            <li>+91 98765 43210</li>
                            <li>wholesale@mahakali.eco</li>
                            <li>Gujarat, India</li>
                        </ul>

                        {/* Theme Toggle - Small, under address */}
                        <div className="theme-toggle-wrapper">
                            <div className="theme-toggle-pill">
                                <button
                                    className={`theme-option ${themeMode === 'light' ? 'active' : ''}`}
                                    onClick={() => handleThemeChange('light')}
                                    aria-label="Light mode"
                                >
                                    <HiSun size={14} />
                                </button>
                                <button
                                    className={`theme-option ${themeMode === 'dark' ? 'active' : ''}`}
                                    onClick={() => handleThemeChange('dark')}
                                    aria-label="Dark mode"
                                >
                                    <HiMoon size={14} />
                                </button>
                                <button
                                    className={`theme-option ${themeMode === 'system' ? 'active' : ''}`}
                                    onClick={() => handleThemeChange('system')}
                                    aria-label="System mode"
                                >
                                    <HiDesktopComputer size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p>&copy; {currentYear} MAHAKALI Eco Clean Solution. Brand: DK.</p>
                    <p>Sustainable cleaning solutions for commercial India</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
