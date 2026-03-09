/**
 * Home Page Component
 * Purpose: Landing page for MAHAKALI Eco Clean Solution
 * Business Reason: First impression for wholesale buyers, builds trust
 * UX: Hero → marquee bar 1 → Why Choose Us → marquee bar 2
 */

import { Link } from 'react-router-dom';
import { HiShieldCheck, HiTruck } from 'react-icons/hi';
import { IoLeaf } from 'react-icons/io5';
import MarqueeBar from '../components/MarqueeBar';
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
    { icon: '📞', text: 'Call 72278 88019 for Bulk Orders' },
    { icon: '🌱', text: 'Non-Toxic & Safe for Daily Use' },
    { icon: '🇮🇳', text: 'Made in India — Serving Commercial India' },
];

// ────────────────────────────────────────────────────────────────────────────

function Home() {
    const features = [
        {
            icon: <HiShieldCheck />,
            title: "Certified Purity",
            description: "Every batch of DK products undergoes rigorous lab testing for maximum commercial efficacy."
        },
        {
            icon: <IoLeaf />,
            title: "Eco-Conscious",
            description: "Biodegradable formulations that are effective on surfaces yet gentle on the environment."
        },
        {
            icon: <HiTruck />,
            title: "Bulk Logistics",
            description: "Seamless nationwide supply chain for hotels, restaurants, and wholesale distributors."
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-container">
                        <div className="hero-content">
                            {/* Badge for professional touch */}
                            <div className="hero-badge">
                                <IoLeaf size={14} />
                                <span>Wholesale Hygiene Partner</span>
                            </div>

                            {/* MAHAKALI must be LARGE and DOMINANT */}
                            <h1 className="hero-title">MAHAKALI</h1>

                            {/* Eco Clean Solution must be smaller */}
                            <h2 className="hero-subtitle">Eco Clean Solution</h2>

                            {/* Tagline focused on wholesale buyers */}
                            <p className="hero-tagline">
                                Mahakali Eco Clean Solutions is Ahmedabad's trusted supplier of high-quality, eco-friendly home cleaning products — available at the most competitive wholesale and retail prices.
                            </p>

                            {/* CTA Buttons */}
                            <div className="hero-buttons">
                                <Link to="/products" className="btn btn-primary">
                                    View Products
                                </Link>
                                <Link to="/contact" className="btn btn-secondary">
                                    Contact for Bulk Orders
                                </Link>
                            </div>
                        </div>

                        {/* Hero Image */}
                        <div className="hero-image">
                            <img
                                src="/products/heropic.png"
                                alt="Professional cleaning products"
                            />
                            <div className="hero-image-badge">
                                <div className="hero-image-badge-icon">
                                    <span>DK</span>
                                </div>
                                <div className="hero-image-badge-text">
                                    <p>Featured Brand</p>
                                    <p>DK Series</p>
                                </div>
                            </div>
                        </div>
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

            {/* Why Choose Us Section */}
            <section className="why-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Business Chooses Us</h2>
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

            {/* ── Marquee Bar 3 — dark strip, scrolls right-to-left, after features ── */}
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
        </div>
    );
}

export default Home;
