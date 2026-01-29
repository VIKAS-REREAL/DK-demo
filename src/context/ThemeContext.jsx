import React, { createContext, useContext, useEffect, useState } from 'react';

// Create the context
const ThemeContext = createContext();

// Custom hook for using the theme context
export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    // Options: 'light', 'dark', 'system'
    const [theme, setTheme] = useState(() => {
        // Check localStorage for saved preference
        const savedTheme = localStorage.getItem('pureflow-theme');
        return savedTheme || 'system';
    });

    useEffect(() => {
        // Function to apply the actual theme (light or dark) to the DOM
        const applyTheme = (targetTheme) => {
            const root = document.documentElement;
            if (targetTheme === 'dark') {
                root.setAttribute('data-theme', 'dark');
            } else {
                root.setAttribute('data-theme', 'light');
            }
        };

        // Determine which theme to apply based on 'system' or explicit choice
        const handleThemeChange = () => {
            if (theme === 'system') {
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                applyTheme(systemPrefersDark ? 'dark' : 'light');
            } else {
                applyTheme(theme);
            }
        };

        handleThemeChange();

        // Save to local storage
        localStorage.setItem('pureflow-theme', theme);

        // Listen for system changes if mode is 'system'
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
            if (theme === 'system') handleThemeChange();
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
