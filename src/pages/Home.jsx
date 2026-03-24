/**
 * Home Page Component
 * Purpose: Landing page for MAHAKALI Eco Clean Solution
 * Business Reason: First impression for wholesale buyers, builds trust
 * UX: Reveal Grid Hero → marquee bar 1 → marquee bar 2 → Trust Strip → Why Choose Us → marquee bar 3 → CTA Banner
 */

import { Link } from 'react-router-dom';
import { LuShieldCheck, LuTruck, LuLeaf, LuFactory, LuArrowRight } from 'react-icons/lu';
import MarqueeBar from '../components/MarqueeBar';
import { useDraggable } from '../hooks/useDraggable';
import '../styles/Home.css';

// ── Marquee content ──────────────────────────────────────────────────────────

const marqueeItemsPrimary = [
    { icon: '🧴', text: 'DK Brand — Premium Hygiene Products' },
    { icon: '🌿', text: 'Eco-Certified Formulations' },
    { icon: '🏨', text: 'Trusted by 5-Star Hotels & Restaurants' },
    { icon: '🚚', text: 'Nationwide Bulk Delivery' },
    { icon: '🔬', text: 'Lab-Tested Every Batch' },
    { icon: '♻️', text: 'Biodegradable & Sustainable' },
    { icon: '💧', text: 'Floor Cleaner · Bleach · Detergent · Dishwash' },
    { icon: '⭐', text: 'Wholesale Prices for Commercial Buyers' },
];

const marqueeItemsAccent = [
    { icon: '🏭', text: 'GIDC Industrial Area, Gujarat' },
    { icon: '📦', text: 'Available in 1L & 5L Bulk Packs' },
    { icon: '🤝', text: 'Reliable B2B Wholesale Partner' },
    { icon: '🧹', text: 'Toilet Cleaner · Handwash · Bleach · Floor Care' },
    { icon: '🏅', text: 'ISO Compliant Manufacturing' },
    { icon: '📞', text: 'Call 7227888019 for Bulk Orders' },
    { icon: '🌱', text: 'Non-Toxic & Safe for Daily Use' },
    { icon: '🇮🇳', text: 'Made in India — Serving Commercial India' },
];

// ────────────────────────────────────────────────────────────────────────────

function Home() {
    // Desktop-only drag refs for each hero product card
    const dragLeft   = useDraggable();
    const dragCenter = useDraggable();
    const dragRight  = useDraggable();

    const features = [
        {
            icon: <LuShieldCheck />,
            title: "Certified Purity",
            description: "Every batch of DK products undergoes rigorous lab testing for maximum commercial efficacy."
        },
        {
            icon: <LuLeaf />,
            title: "Eco-Conscious",
            description: "Biodegradable formulations that are effective on surfaces yet gentle on the environment."
        },
        {
            icon: <LuTruck />,
            title: "Bulk Logistics",
            description: "Seamless nationwide supply chain for hotels, restaurants, and wholesale distributors."
        },
        {
            icon: <LuFactory />,
            title: "Direct from Factory",
            description: "Manufactured at our GIDC facility in Gandhinagar and shipped directly — no middlemen, maximum freshness of stock."
        }
    ];

    return (
        <div className="home">
            {/* Hero Section — Reveal Grid */}
            <section className="hero">
                <div className="hero-noise" aria-hidden="true" />
                <div className="hero-grid">
                    {/* Left Column — Brand Text */}
                    <div className="hero-text-col">
                        <span className="hero-eyebrow">AHMEDABAD · GUJARAT · SINCE 2019</span>
                        


                        <h1 className="hero-title">MAHAKALI</h1>
                        
                        <div className="hero-subtitle-row hero-subtitle-row--bottom">
                            <div className="hero-subtitle-line" aria-hidden="true" />
                            <h2 className="hero-subtitle">Eco Clean Solution</h2>
                        </div>

                        <div className="hero-category-chips">
                            <span className="hero-chip">Floor Care</span>
                            <span className="hero-chip">Kitchen & Dish</span>
                            <span className="hero-chip">Personal Hygiene</span>
                        </div>
                        <p className="hero-tagline">
                            Mahakali Eco Clean Solutions is Ahmedabad's trusted supplier of high-quality, eco-friendly home cleaning products - available at the most competitive wholesale and retail prices.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/products" className="btn btn-primary hero-btn-primary">
                                View Products <LuArrowRight className="hero-btn-icon" />
                            </Link>
                            <Link to="/contact" className="btn btn-secondary">
                                Contact for Bulk Orders
                            </Link>
                        </div>
                        
                        <div className="hero-trust-row">
                            <span className="hero-trust-dot" aria-hidden="true">●</span>
                            <span className="hero-trust-text">Trusted by 500+ Hotels & Restaurants in Gujarat</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel — moved out of hero-grid so it flawlessly bleeds to right edge of screen */}
                <div className="hero-product-panel">
                    <div className="hero-product-stack">
                        {/* ── Left card: Dishwash. data-base-transform must match the CSS transform for this card ── */}
                        <div
                            ref={dragLeft.ref}
                            onMouseDown={dragLeft.onMouseDown}
                            className="hero-bottle-group hero-bottle-group--left"
                            data-base-transform="translateY(0)"
                            style={{ cursor: 'grab' }}
                        >
                            <div className="hero-product-label">Dishwash · Lemon</div>
                            <img
                                src="/products/dishwash-liquid-yellow 1.png"
                                alt="DK Dishwash Liquid"
                                className="hero-bottle"
                                draggable={false}
                            />
                        </div>
                        
                        {/* ── Center card: Floor Cleaner — the big focal card ── */}
                        <div
                            ref={dragCenter.ref}
                            onMouseDown={dragCenter.onMouseDown}
                            className="hero-bottle-group hero-bottle-group--center"
                            data-base-transform="translate(-50%, -50%)"
                            style={{ cursor: 'grab' }}
                        >
                            <div className="hero-product-label">Floor Cleaner · 5L</div>
                            <img
                                src="/products/floor-clener-big 1.png"
                                alt="DK Floor Cleaner"
                                className="hero-bottle"
                                draggable={false}
                            />
                        </div>

                        {/* ── Right card: Handwash ── */}
                        <div
                            ref={dragRight.ref}
                            onMouseDown={dragRight.onMouseDown}
                            className="hero-bottle-group hero-bottle-group--right"
                            data-base-transform="translateY(0)"
                            style={{ cursor: 'grab' }}
                        >
                            <div className="hero-product-label">Handwash Liquid</div>
                            <img
                                src="/products/handwash-liquid-big 1.png"
                                alt="DK Handwash Liquid"
                                className="hero-bottle"
                                draggable={false}
                            />
                        </div>
                    </div>

                    <div className="hero-panel-ticker">
                        <span>5L & 1L Packs Available</span>
                        <div className="hero-ticker-divider" />
                        <span>Wholesale Pricing</span>
                    </div>
                </div>
            </section>

            {/* ── Marquee Bar 1 — solid primary, scrolls right-to-left ── */}
            <MarqueeBar
                items={marqueeItemsPrimary}
                speed={35}
                variant="primary"
            />

            {/* ── Marquee Bar 2 — light accent, scrolls left-to-right ── */}
            <MarqueeBar
                items={marqueeItemsAccent}
                speed={28}
                reverse={true}
                variant="accent"
            />

            {/* ── Trust Strip ── */}
            <section className="trust-strip">
                <div className="trust-strip-inner">
                    <div className="trust-stat">
                        <span className="trust-value">500+</span>
                        <span className="trust-label">Hotels & Restaurants</span>
                    </div>
                    <div className="trust-divider" aria-hidden="true" />
                    <div className="trust-stat">
                        <span className="trust-value">5</span>
                        <span className="trust-label">Product Lines</span>
                    </div>
                    <div className="trust-divider" aria-hidden="true" />
                    <div className="trust-stat">
                        <span className="trust-value">10L+</span>
                        <span className="trust-label">Litres Monthly</span>
                    </div>
                    <div className="trust-divider" aria-hidden="true" />
                    <div className="trust-stat">
                        <span className="trust-value">Ahmedabad</span>
                        <span className="trust-label">Headquarters</span>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="why-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Commercial Buyers Choose Us</h2>
                        <p className="section-description">
                            Reliability is our recipe. We deliver premium DK formulations with industrial efficiency.
                        </p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Visit Our Shop ── */}
            <section className="visit-shop">
                <div className="container">
                    <div className="visit-shop-grid">
                        <div className="visit-shop-info">
                            <span className="cta-eyebrow">Visit Our Offline Store</span>
                            <h2 className="section-title">Wholesale Depot in Ahmedabad</h2>
                            <p className="section-description">
                                Experience the quality of DK products first-hand. Bulk buyers and retailers are welcome to visit our shop for direct purchase and product demonstrations.
                            </p>
                            <div className="shop-details">
                                <div className="shop-detail-item">
                                    <strong>📍 Location:</strong> Shop No. A/16, Shayona Greens, Gota, Ahmedabad
                                </div>
                                <div className="shop-detail-item">
                                    <strong>⏰ Shop Hours:</strong> 10:00 AM - 07:00 PM
                                </div>
                            </div>
                            <a
                                href="https://maps.app.goo.gl/d7voPNq6yXZwe8L68"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                Get Directions <LuArrowRight />
                            </a>
                        </div>
                        <div className="visit-shop-visual">
                            <div className="shop-map-card">
                                {/* Placeholder for a map screenshot or visual of the shop */}
                                <img
                                    src="/maps.png"
                                    alt="Mahakali Eco Clean Shop Front"
                                />
                                <div className="map-overlay">
                                    <span>Gota, Ahmedabad</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Marquee Bar 3 — dark strip ── */}
            <MarqueeBar
                items={[
                    { icon: '🧴', text: 'Floor Cleaner' },
                    { icon: '🧪', text: 'Bleaching Liquid' },
                    { icon: '👕', text: 'Detergent Liquid' },
                    { icon: '🚽', text: 'Toilet Cleaner' },
                    { icon: '🖐️', text: 'Handwash' },
                    { icon: '🍽️', text: 'Dishwash Liquid' },
                    { icon: '🌿', text: 'DK Eco Clean Series' },
                    { icon: '📦', text: 'Available in Bulk' },
                ]}
                speed={22}
                variant="dark"
            />

            {/* ── CTA Banner ── */}
            <section className="cta-banner">
                <div className="cta-banner-inner">
                    <span className="cta-eyebrow">Ready to Scale Up?</span>
                    <h2 className="cta-title">Let's Talk Bulk Orders</h2>
                    <p className="cta-body">
                        Connect with our wholesale team for custom pricing, product catalog, and delivery planning.
                    </p>
                    <Link to="/contact" className="cta-btn">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Home;
