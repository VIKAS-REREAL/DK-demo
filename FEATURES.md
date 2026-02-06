# 🌟 Features

## 🖥️ Core Functionality
1.  **SPA Navigation**: Fast, client-side routing using `react-router-dom` with no page reloads.
2.  **Centralized Data Store**: All product data, logic, and company info managed in `data.js` for easy updates.
3.  **Responsive Design**: Fully responsive layout adapting from mobile (320px) to large desktops (1920px+).

## 🎨 UI & UX Features

### 1. Advanced Theme System
*   **Three Modes**: Light, Dark, and System (Auto).
*   **Persistence**: Remembers user preference via `localStorage`.
*   **Smart Detection**: "System" mode listens to OS-level `prefers-color-scheme` changes in real-time.
*   **Implementation**: CSS Variable abstraction layer in `global.css`.

### 2. Immersive Products Experience
*   **Product Grid**: Clean, responsive grid layout for product cards.
*   **Live Scale Transition**: When clicking "+", the card physically morphs into the modal using coordinate tracking (`getBoundingClientRect`).
*   **Glassmorphism Modal**: Features backdrop blur (`backdrop-filter: blur(24px)`), translucent borders, and shadow depth.
*   **Image Carousel**:
    *   Auto-playing carousel for product images.
    *   Smooth fade/slide transitions.
    *   Interactive dot navigation.

### 3. Motion & Physics
*   **Lenis Smooth Scroll**: Integrated `@studio-freight/lenis` for buttery smooth momentum scrolling.
*   **Elastic Footer**:
    *   Custom physics-based animation using `requestAnimationFrame`.
    *   **Stretch**: Stretching effect when scrolling matches the momentum at the page bottom.
    *   **Bounce Back**: Realistic spring-back animation when scrolling stops.
*   **Navbar Behavior**:
    *   **Brand Logo**: SVG logo (`main_logo.svg`) displayed next to brand name with subtle hover scale effect.
    *   Sticky positioning with backdrop blur.
    *   Dynamic height reduction on scroll (compact mode).
    *   **Dynamic Border-Radius**: Bottom corners smoothly transition to rounded (`var(--radius-xl)`) when scrolled, matching the footer's top corners. Returns to square when at the top of the page.

### 4. Accessibility (A11y)
*   **Semantic HTML**: Proper use of `<nav>`, `<main>`, `<footer>`, `<article>`.
*   **Keyboard Navigation**: Full support for keyboard interaction (Esc to close modal, Tab navigation).
*   **ARIA Labels**: Interactive elements have descriptive labels for screen readers.
*   **Reduced Motion**: Respects OS motion settings (where applicable).

## 📄 Pages Breakdown

*   **Home**:
    *   Hero section with "MAHAKALI" brand dominance.
    *   "Why Choose Us" features grid.
    *   Call-to-Action (CTA) drivers.
*   **Products**:
    *   Full catalog view.
    *   Detailed view via Overlay Modal.
*   **About**:
    *   Company history and values.
    *   Visual storytelling.
*   **Contact**:
    *   Bulk order inquiry form.
    *   Interactive success states.
