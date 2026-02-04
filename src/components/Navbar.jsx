/**
 * Navbar Component
 * Purpose: Sticky navigation with theme toggle and mobile responsive menu
 * Features: Scroll behavior (height reduces on scroll), hamburger menu on mobile
 * Business Reason: Easy navigation for wholesale buyers across all pages
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX, HiSun, HiMoon } from 'react-icons/hi';
import '../styles/Navbar.css';

function Navbar({ theme, toggleTheme }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Scroll behavior: reduce navbar height when user scrolls down
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <>
            <nav className={`navbar ${isScrolled ? 'scrolled' : 'not-scrolled'}`}>
                <div className="navbar-container">
                    {/* Brand Logo - MAHAKALI must always be dominant */}
                    <Link to="/" className="navbar-brand">
                        <span className="navbar-brand-title">MAHAKALI</span>
                        <span className="navbar-brand-subtitle">Eco Clean Solution</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="navbar-menu">
                        <ul className="navbar-links">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
                                        aria-label={`Navigate to ${link.name}`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className="theme-toggle"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <HiSun size={20} /> : <HiMoon size={20} />}
                        </button>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="navbar-hamburger"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <HiX /> : <HiMenu />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`navbar-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <ul className="navbar-mobile-links">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className="navbar-mobile-link"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

export default Navbar;
