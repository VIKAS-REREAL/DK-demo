# MAHAKALI Eco Clean Solution

Professional wholesale hygiene supplier website built with React and Vite.

## 🎯 Project Overview

**Business**: MAHAKALI Eco Clean Solution  
**Brand**: DK  
**Type**: Wholesale + Retail Hygiene Products  
**Purpose**: Informational website for commercial buyers

## 📦 Technology Stack

- **Framework**: React 18 with Vite
- **Routing**: react-router-dom
- **Icons**: react-icons
- **Email**: Resend (for contact form)
- **Styling**: Pure CSS3 with CSS Variables
- **NO**: Tailwind, Bootstrap, animation libraries, state management libraries

## 🌐 Pages

1. **Home** (`/`) - Hero section with brand prominence and value propositions
2. **Products** (`/products`) - DK product catalog with 1L/5L sizing
3. **About** (`/about`) - Company story and commitment
4. **Contact** (`/contact`) - Business inquiry form with Resend integration

## 🎨 Design System

All styling uses CSS Variables defined in `src/styles/global.css`:

### Colors
- `--color-primary`: #386641 (Forest Green)
- `--color-secondary`: #6a994e (Leaf Green)
- `--color-bg`, `--color-surface`, `--color-text`, etc.

### Typography
- Font: Manrope (Google Fonts)
- Sizes: `--font-xs` through `--font-4xl`

### Spacing
- `--space-xs` (8px) through `--space-3xl` (96px)

### Theme Modes
- Light (default)
- Dark
- System (follows OS preference)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky nav with scroll behavior
│   └── Footer.jsx        # Site footer
├── pages/
│   ├── Home.jsx          # Landing page
│   ├── Products.jsx      # Product catalog
│   ├── About.jsx         # Company info
│   └── Contact.jsx       # Contact form
├── styles/
│   ├── global.css        # Design system & base styles
│   ├── Navbar.css
│   ├── Footer.css
│   ├── Home.css
│   ├── Products.css
│   ├── About.css
│   └── Contact.css
├── data.js               # Products & contact data
├── App.jsx               # Router & theme logic
└── main.jsx              # React entry point
```

## 🚀 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🔑 Environment Variables

For Resend email integration, create `.env`:

``
VITE_RESEND_API_KEY=your_resend_api_key_here
```

## 📝 Brand Hierarchy (MANDATORY)

Across all pages:
- **MAHAKALI** → Large, bold, dominant
- **Eco Clean Solution** → Smaller subtitle

This hierarchy appears on:
- Navbar
- Hero section
- Footer
- All pages

## 🛠️ Key Features

### Navbar
- Sticky positioning
- Scrollreduces height when scrolling down
- Mobile hamburger menu
- Theme toggle (Light/Dark)

### Products
- Grid layout (responsive)
- DK brand badge on all products
- Available sizes: 1L and 5L
- "Enquire Now" CTAs

### Contact Form
- Business-focused fields:
  - Name
  - Business Name
  - Phone
  - Email
  - Bulk requirement message
- Success state replaces form
- Resend integration ready

### Theme System
- Three modes: Light, Dark, System
- localStorage persistence
- CSS Variable-based (smooth transitions)
- System preference detection

## ♿ Accessibility

- All images have `alt` attributes
- Buttons have `aria-label`
- Large, readable text
- Mobile-friendly tap targets
- Semantic HTML5

## 📱 Responsive Design

- Mobile-first CSS
- Breakpoint: 768px
- Touch-friendly on mobile
- Desktop-optimized layout

## 🎯 Business Focus

This website is designed specifically for:
- Wholesale distributors
- Hotels and restaurants
- Commercial buyers
- Retail supply chains

**NOT an e-commerce site** - No pricing, no checkout, inquiry-based only.

## 📋 Products (DK Brand)

1. Floor Cleaner (1L / 5L)
2. Bleaching Liquid (1L / 5L)
3. Detergent Liquid (1L / 5L)
4. Toilet Cleaner (1L / 5L)
5. Handwash (1L / 5L)
6. Dishwash (1L / 5L)

## 📧 Contact Information

- **Phone**: +91 98765 43210
- **Email**: wholesale@mahakali.eco
- **Address**: GIDC Industrial Area, Gujarat, India

---

**Built for**: Real business use  
**Maintained by**: MAHAKALI Eco Clean Solution Team  
**Version**: 1.0.0
