/**
 * Main App Component
 * Purpose: Root component with routing and theme management
 * Features: Three-mode theme system (Light/Dark/System), React Router setup
 * Business Reason: Professional website structure for MAHAKALI wholesale business
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/global.css';

// Scroll to top on route change
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function App() {
    const [theme, setTheme] = useState('light');
    const [themeMode, setThemeMode] = useState('light'); // 'light', 'dark', or 'system'

    // Initialize theme from localStorage or system preference
    useEffect(() => {
        const savedMode = localStorage.getItem('themeMode') || 'light';
        setThemeMode(savedMode);
        applyTheme(savedMode);
    }, []);

    // Apply theme based on mode (light, dark, or system)
    const applyTheme = (mode) => {
        let actualTheme = mode;

        if (mode === 'system') {
            // Check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            actualTheme = prefersDark ? 'dark' : 'light';
        }

        setTheme(actualTheme);
        document.documentElement.setAttribute('data-theme', actualTheme);
    };

    // Toggle theme
    const toggleTheme = () => {
        const newMode = theme === 'light' ? 'dark' : 'light';
        setThemeMode(newMode);
        applyTheme(newMode);
        localStorage.setItem('themeMode', newMode);
    };

    // Listen for system theme changes when in system mode
    useEffect(() => {
        if (themeMode === 'system') {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const handleChange = () => applyTheme(themeMode);

            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        }
    }, [themeMode]);

    return (
        <Router>
            <ScrollToTop />
            <div className="app">
                <Navbar theme={theme} toggleTheme={toggleTheme} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
