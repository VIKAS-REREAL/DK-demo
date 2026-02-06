/**
 * Home Page Component
 * Purpose: Landing page for MAHAKALI Eco Clean Solution
 * Business Reason: First impression for wholesale buyers, builds trust
 * UX: Hero section highlights brand, why choose us section builds credibility
 */

import { Link } from 'react-router-dom';
import { HiShieldCheck, HiTruck } from 'react-icons/hi';
import { IoLeaf } from 'react-icons/io5';
import '../styles/Home.css';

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
                                Wholesale and retail supplier of professional-grade cleaning products.
                                Trusted by hotels, restaurants, and commercial buyers nationwide.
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
        </div>
    );
}

export default Home;
