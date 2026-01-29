import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaSun, FaMoon, FaDesktop } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

/**
 * Navbar Component
 * 
 * WHY: Provides main navigation, brand identity, and theme control.
 * Stuck to top for easy access. Shrinks on scroll to maximize screen space.
 * 
 * WHAT IT SOLVES: 
 * - Navigation between pages
 * - User preference control (Theme)
 * - Mobile responsiveness via hamburger menu
 */
const Navbar = () => {
    const { theme, setTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Handle scroll effect for shrinking navbar
    useEffect(() => {
        const handleScroll = () => {
            // If user scrolls down more than 50px, reduce navbar height
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Cycle through themes: Light -> Dark -> System -> Light
    const toggleTheme = () => {
        if (theme === 'light') setTheme('dark');
        else if (theme === 'dark') setTheme('system');
        else setTheme('light');
    };

    // Get icon for current theme
    const getThemeIcon = () => {
        if (theme === 'light') return <FaSun />;
        if (theme === 'dark') return <FaMoon />;
        return <FaDesktop />; // System
    };

    // Close mobile menu when a link is clicked
    const closeMobileMenu = () => setIsMobileOpen(false);

    return (
        <nav className={`navbar ${isScrolled ? 'shrink' : ''}`}>
            <div className="navbar-container">
                {/* Brand Logo */}
                <Link to="/" className="logo" onClick={closeMobileMenu}>
                    <span>PureFlow</span>
                </Link>

                {/* Desktop & Mobile Navigation Links */}
                <div className={`nav-links ${isMobileOpen ? 'open' : ''}`}>
                    <NavLink
                        to="/"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/products"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        Products
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        About
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        Contact
                    </NavLink>
                </div>

                {/* Action Buttons */}
                <div className="nav-actions">
                    {/* Theme Toggle */}
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Current theme: ${theme}. Click to switch.`}
                        title={`Current theme: ${theme}`}
                    >
                        {getThemeIcon()}
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        aria-label="Toggle navigation menu"
                    >
                        {isMobileOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
