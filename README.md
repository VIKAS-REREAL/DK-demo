# MAHAKALI Eco Clean Solution (DK Project)

## 📌 Project Overview
**MAHAKALI Eco Clean Solution** is a professional, high-fidelity web application designed for a wholesale hygiene product supplier. The platform serves as a digital catalog and lead generation tool, connecting commercial buyers (hotels, restaurants, wholesalers) with the "DK" brand of cleaning products.

The project emphasizes a premium user experience with smooth animations, a robust theme system, and a "nature-tech" aesthetic that balances eco-friendliness with industrial reliability.

## 🚀 Key Highlights
- **Framework**: React 18 + Vite
- **Styling**: Pure CSS3 with detailed Design System (CSS Variables) - *No CSS Frameworks used*
- **Performance**: 60fps animations, optimized assets, smooth scrolling via Lenis
- **UX**: Elastic fluid interactions, glassmorphism, focus on accessibility

## 🛠 Installation & Setup

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm (v7.0.0 or higher)

### Setup Steps
1. **Clone the repository**
   ```bash
   git clone <repository_url>
   cd "DK project"
   ```

2. **Install Dependencies**
   ```bash
   npm install
    # Installs React, Vite, React Router, React Icons, Lenis
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Access the app at `http://localhost:5173` (or port shown in terminal).

4. **Build for Production**
   ```bash
   npm run build
   ```

## 📂 Project Structure
```
DK PROJECT
├── public/              # Static assets (images, icons)
│   └── products/        # Product images
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Footer.jsx   # Elastic footer with theming
│   │   ├── Navbar.jsx   # Sticky responsive navigation
│   │   └── ProductModal.jsx # Complex overlay system
│   ├── pages/           # Route views
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── styles/          # Modular CSS architecture
│   │   ├── global.css   # Variables & Reset
│   │   ├── ProductModal.css
│   │   └── ...
│   ├── App.jsx          # Main Layout & Scroll Logic
│   ├── main.jsx         # Entry Point
│   └── data.js          # Centralized content store
└── ...config files
```

## 🤝 Contribution & Maintenance
This project incorporates several advanced UI patterns. When editing:
- **Styles**: Always use CSS variables from `global.css` for consistency.
- **Animations**: Prefer `requestAnimationFrame` or CSS transforms over layout properties (top/left) for performance.
- **Data**: Update `src/data.js` to modify product listings.

---
*Created for College Project Submission - 2026*
