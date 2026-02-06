# 🏗️ Methods & Architecture

## 📚 Technology Stack
*   **Core**: React 18 (Functional Components, Hooks)
*   **Build Tool**: Vite (Fast HMR, Optimized Build)
*   **Language**: JavaScript (ES6+)
*   **Styling**: Vanilla CSS3 + CSS Custom Properties (Variables)
*   **Routing**: React Router v6

## 📦 Key Libraries
| Library | Purpose |
| :--- | :--- |
| `react-router-dom` | internal routing and navigation |
| `react-icons` | SVG icons (HeroIcons set) |
| `lenis` | High-performance smooth scrolling engine |

## 📐 Architecture Patterns

### 1. Component-Based Architecture
The project follows a modular structure where UI elements are broken down into small, reusable pieces:
*   **Components**: Low-level UI (Navbar, Footer, ProductModal).
*   **Pages**: High-level views that assemble components.
*   **Styles**: Modular CSS files corresponding to specific components (e.g., `Navbar.css`, `ProductModal.css`).

### 2. Design Tokens (CSS Variables)
We utilize a strict Design System defined in `global.css`. Hardcoded values are forbidden in components.
*   **Tokens**: `--color-primary`, `--space-md`, `--radius-xl`.
*   **Benefit**: changing one variable updates the entire application (e.g., Theme switching).

### 3. Coordinate-Based Animations (FLIP-like)
For the "Zoom to Modal" effect, we use a technique similar to FLIP (First, Last, Invert, Play):
1.  **Capture**: On click, capture `getBoundingClientRect()` of the source Card.
2.  **Pass**: Pass these coordinates (x, y, width, height) to the Modal.
3.  **Position**: Initial render of Modal uses these coords to match the Card exactly.
4.  **Animate**: CSS Transition scales the Modal to `transform: none` (center screen).

### 4. Physics-Based Animation Loop
For the Elastic Footer:
*   Instead of CSS scroll-timeline (limited browser support), we use a JS `requestAnimationFrame` loop.
*   We calculate `distanceToBottom` and interpolate a `stretch` value.
*   **Lerp (Linear Interpolation)** is used to smooth out the values, preventing jittery motion.

## 🧠 Techniques & Optimizations

*   **Virtual Scroll (Lenis)**: Native scrolling is hijacked to provide momentum and easing, making the app feel "app-like".
*   **Glassmorphism**: Using `backdrop-filter: blur()` combined with semi-transparent backgrounds to create depth.
*   **State Management**: Local state (`useState`) is sufficient for this scale. `useEffect` handles side-effects like Body Scroll locking.
*   **Prop Drilling**: Minimal. "Theme Mode" is passed down, but most data is imported directly from `data.js`.
