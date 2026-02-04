/**
 * Footer Component
 * Purpose: Consistent footer across all pages
 * Business Reason: Provide navigation links and brand reinforcement
 * UX: Dark themed footer with clear sections
 */

import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-brand">
                        <h2>MAHAKALI</h2>
                        <p className="footer-brand-subtitle">Eco Clean Solution</p>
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

                    {/* Contact Info */}
                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul className="footer-links">
                            <li>+91 98765 43210</li>
                            <li>wholesale@mahakali.eco</li>
                            <li>Gujarat, India</li>
                        </ul>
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
