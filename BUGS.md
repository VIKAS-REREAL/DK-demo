# 🐛 Bug History & Solutions

This document tracks significant technical challenges encountered during development and their solutions.

## 1. ❌ Tailwind CSS Conflict
*   **Issue**: Initial setup included Tailwind CSS, but the styling requirement was strictly "Vanilla CSS + Variables". Tailwind classes were causing conflicts and polluting the DOM.
*   **Solution**:
    *   Completely uninstalled Tailwind (`npm uninstall tailwindcss postcss autoprefixer`).
    *   Deleted `tailwind.config.js` and `postcss.config.js`.
    *   Cleaned `index.css` of `@tailwind` directives.
    *   Built a custom robust CSS Variable system in `Global.css` to replace utility classes.

## 2. ❌ CSS Import Path Errors
*   **Issue**: Components were attempting to import CSS files using relative paths (e.g., `./Navbar.css`) but the files were moved to a centralized `src/styles/` directory.
*   **Solution**: Updated all import statements in `.jsx` files to point to `../styles/[Component].css`.

## 3. ❌ Image Loading & Fallbacks
*   **Issue**: Initial product images were placeholders. When switching to local file paths, some paths were incorrect or broke the grid layout.
*   **Solution**:
    *   Standardized all images into `public/products/`.
    *   Updated `data.js` with correct relative paths.
    *   Implemented object-fit: contain` css to ensure images of varying aspect ratios fit uniformly in cards.

## 4. ❌ "Janky" Elastic Footer
*   **Issue**: The first iteration of the elastic footer used basic CSS classes toggled by scroll events. This fired too frequently, causing a "stuttering" or "laggy" animation.
*   **Solution**:
    *   Refactored to use `requestAnimationFrame` loop in `App.jsx`.
    *   Implemented `Lenis` for smooth scroll input.
    *   Added dampening (Lerp) to the stretch factor so it doesn't snap instantly.
    *   Separated the "Stretch" logic from the "Bounce Back" animation for cleaner physics.

## 5. ❌ Flat Modal Transition
*   **Issue**: The product modal just "appeared" (fade in), disconnecting it from the user's context of *which* product they clicked.
*   **Solution**:
    *   Implemented coordinate tracking.
    *   Added `cardRect` state to `Products.jsx`.
    *   Used CSS Variables (`--start-x`, `--start-y`) to dynamically set the transform origin of the modal for a "Zoom" effect.

## 6. ❌ Theme Sync in Glass Modal
*   **Issue**: The glassmorphism effect looked good in Light mode but unreadable (too bright) in Dark mode.
*   **Solution**:
    *   Added specific `[data-theme='dark']` overrides for the modal background opacity and border colors.
    *   Used semi-transparent dark gradients for dark mode glass effect.
