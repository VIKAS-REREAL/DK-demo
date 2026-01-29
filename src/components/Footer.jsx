import React from 'react';
import './Footer.css';

/**
 * Footer Component
 * 
 * WHY: Provides copyright info and simple brand reinforcement at the bottom.
 * WHAT IT SOLVES: Signals the end of the page content.
 */
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <p>&copy; {new Date().getFullYear()} PureFlow Hygiene. Eco-friendly solutions for your home.</p>
            </div>
        </footer>
    );
};

export default Footer;
