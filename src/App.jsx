/**
 * Main App Component
 * Purpose: Root component with routing and theme management
 * Features: Lenis smooth scroll, elastic footer effect, 3-mode theme system
 * Business Reason: Professional website structure for MAHAKALI wholesale business
 */

import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/global.css';

// Scroll to top on route change
function ScrollToTop({ lenis }) {
    const { pathname } = useLocation();

    useEffect(() => {
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, lenis]);

    return null;
}

function App() {
    const [theme, setTheme] = useState('light');
    const [themeMode, setThemeMode] = useState('system');
    const [colorPalette, setColorPalette] = useState('blue');
    const lenisRef = useRef(null);
    const footerRef = useRef(null);
    const stretchAmountRef = useRef(0);
    const isBouncingRef = useRef(false);

    // Initialize Lenis smooth scroll
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            smoothWheel: true,
        });

        lenisRef.current = lenis;

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    // Initialize theme and palette from localStorage
    useEffect(() => {
        const savedMode = localStorage.getItem('themeMode') || 'system';
        const overridePalette = 'blue'; // user explicitly asked for blue only
        setThemeMode(savedMode);
        applyTheme(savedMode);
        setColorPalette(overridePalette);
        document.documentElement.setAttribute('data-palette', overridePalette);
    }, []);

    const handlePaletteChange = (palette) => {
        setColorPalette(palette);
        document.documentElement.setAttribute('data-palette', palette);
        localStorage.setItem('colorPalette', palette);
    };

    const applyTheme = (mode) => {
        let actualTheme = mode;
        if (mode === 'system') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            actualTheme = prefersDark ? 'dark' : 'light';
        }
        setTheme(actualTheme);
        document.documentElement.setAttribute('data-theme', actualTheme);
    };

    const handleThemeModeChange = (mode) => {
        setThemeMode(mode);
        applyTheme(mode);
        localStorage.setItem('themeMode', mode);
    };

    // Listen for system theme changes
    useEffect(() => {
        if (themeMode === 'system') {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const handleChange = () => applyTheme(themeMode);
            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        }
    }, [themeMode]);

    // Smooth elastic footer effect
    useEffect(() => {
        let animationFrame;

        const updateFooter = () => {
            const footer = document.querySelector('.footer');
            if (!footer) return;

            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const distanceToBottom = documentHeight - (scrollY + windowHeight);

            // Calculate target stretch (only when very close to bottom)
            let targetStretch = 0;
            if (distanceToBottom <= 0) {
                // At absolute bottom - apply stretch based on overscroll attempt
                targetStretch = Math.min(Math.abs(distanceToBottom) * 0.5, 15);
            }

            // Smooth interpolation towards target
            const currentStretch = stretchAmountRef.current;
            const diff = targetStretch - currentStretch;

            if (Math.abs(diff) > 0.1) {
                // Lerp towards target
                stretchAmountRef.current += diff * 0.15;
            } else if (targetStretch === 0 && currentStretch > 0.5 && !isBouncingRef.current) {
                // Trigger bounce back
                isBouncingRef.current = true;
                footer.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                footer.style.transform = 'scaleY(1) translateY(0)';

                setTimeout(() => {
                    footer.style.transition = 'transform 0.1s ease-out';
                    isBouncingRef.current = false;
                    stretchAmountRef.current = 0;
                }, 500);
            } else if (!isBouncingRef.current) {
                stretchAmountRef.current = targetStretch;
            }

            // Apply transform (only if not bouncing)
            if (!isBouncingRef.current && stretchAmountRef.current > 0) {
                const scale = 1 + (stretchAmountRef.current * 0.002);
                const translateY = -stretchAmountRef.current * 0.5;
                footer.style.transform = `scaleY(${scale}) translateY(${translateY}px)`;
            }

            animationFrame = requestAnimationFrame(updateFooter);
        };

        animationFrame = requestAnimationFrame(updateFooter);

        return () => {
            cancelAnimationFrame(animationFrame);
        };
    }, []);

    return (
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <ScrollToTop lenis={lenisRef.current} />
            <div className="app">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
                <Footer
                    theme={theme}
                    themeMode={themeMode}
                    setThemeMode={handleThemeModeChange}
                    colorPalette={colorPalette}
                    setColorPalette={handlePaletteChange}
                />
            </div>
        </Router>
    );
}

export default App;
