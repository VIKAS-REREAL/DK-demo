# Low-Level Code Understanding & Documentation

This document provides a detailed technical breakdown of the "Mahakali Eco Friendly Cleaning" prototype. Use this to explain the code and your implementation decisions during your internship review.

---

## 1. Project Concept
**Mahakali Eco Friendly Cleaning Company** is a simulated brand focused on sustainable, non-toxic cleaning products. The website prototype reflects these values through its design ("Green/Clean" aesthetic) and content.

---

## 2. Structure & File Overview
- **index.html**: Content structure including Home, Products, About, and Contact sections tailored to the eco-theme.
- **style.css**: Theme engine utilizing a "Fresh Nature Glass" design system.
- **script.js**: Interactivity layer (Navigation, Popups, Form simulation).

---

## 3. HTML Architecture (`index.html`)

### **Semantic Sections**
- **Home**: Features a hero banner with an inspiring eco-friendly message and call-to-action (CTA).
- **Products**: A grid layout displaying items like "Bio-Active Multi-Cleaner" and "Bamboo Essentials".
- **About**: Contains the brand story (Mahakali as a protector) and core values (Vegan, Zero Waste).
- **Contact**: A functional form for business inquiries or customer support.

### **SPA Logic**
We maintain the Single Page Application approach. All sections exist in the file but are toggled using JavaScript (`display: none` vs `display: block`).

---

## 4. Styling & CSS Techniques (`style.css`)

### **Design System: "Fresh Nature Glassmorphism"**
- **Colors**: 
    - **Primary**: Forest Green (`#2e7d32`) & Leaf Green (`#4caf50`) - Represents nature and growth.
    - **Background**: Soft White/Blue Gradient (`#e0f7fa` to `#ffffff`) - Represents fresh air and water.
    - **Text**: Charcoal (`#2c3e50`) - Softer than black for better readability on light backgrounds.
- **Glass Effect**:
    - The `.glass` class uses a **white-tinted** transparency (`rgba(255, 255, 255, 0.7)`), different from the previous dark theme. This creates a "frosted window" look that feels clean and hygienic.

### **Animations**
- **Floating Background**: Subtle green bubbles/shapes drift in the background (`@keyframes rotate`) to make the page feel alive and organic.
- **Card Hover**: Cards lift up and cast a soft green shadow when hovered, encouraging user interaction.

---

## 5. JavaScript Logic (`script.js`)

*(Unchanged logic from previous version, adapted contextually)*
- **Navigation**: Clicking specific nav links triggers `showSection()`, which hides all other sections and fades in the requested one.
- **Popup System**: The "Coming Soon" popup is reused for product clicks, indicating that the e-commerce functionality is a future feature.

---

## 6. Internship Review Talking Points
- "**I chose a fresh, light color palette to align with the psychological associations of cleanliness and ecology.**"
- "**I implemented a responsive grid system for the products to ensure they look good on mobile and desktop.**"
- "**The code is modular, separating content (HTML), presentation (CSS), and logic (JS) strictly, showing adherence to separation of concerns.**"
