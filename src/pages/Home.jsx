import React from 'react';
import { Link } from 'react-router-dom';
import Testimonials from '../components/Testimonials';
import { FaLeaf, FaHandSparkles, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import './Home.css';

/**
 * Home Page
 * 
 * WHY: First impression. Communicates the "Safe, Clean, Eco-friendly" value proposition.
 * 
 * STRUCTURE:
 * 1. Hero: Impactful header + Call to Action.
 * 2. Features: Why choose us? (Icons + Text)
 * 3. Testimonials: Social proof.
 */
const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    {/* Simple SVG Background Shape */}
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="hero-blob">
                        <path fill="currentColor" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,70.9,32.2C59.6,42.9,48.3,51.4,36.5,58.3C24.7,65.2,12.4,70.5,-1.2,72.6C-14.8,74.7,-29.6,73.6,-42.6,67.1C-55.6,60.6,-66.8,48.7,-74.6,35.3C-82.4,21.9,-86.8,7,-84.9,-7.1C-83,-21.2,-74.8,-34.5,-64.1,-44.6C-53.4,-54.7,-40.2,-61.6,-27.2,-69.5C-14.2,-77.4,-1.4,-86.3,12.2,-87.3C25.8,-88.3,44.7,-76.4,44.7,-76.4Z" transform="translate(100 100)" />
                    </svg>
                </div>

                <div className="container hero-content">
                    <h1>Purity for Your Home,<br />Safety for Your Family.</h1>
                    <p className="hero-text">
                        Experience the power of nature with PureFlow Hygiene.
                        Eco-friendly, non-toxic, and effective cleaning solutions designed for modern homes.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/products" className="btn btn-primary">
                            View Products <FaArrowRight style={{ marginLeft: '8px' }} />
                        </Link>
                        <Link to="/contact" className="btn btn-secondary">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon"><FaLeaf /></div>
                            <h3>Eco-Friendly</h3>
                            <p>Plant-based ingredients that are tough on dirt but safe for the planet.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><FaShieldAlt /></div>
                            <h3>Non-Toxic</h3>
                            <p>Free from harsh chemicals, sulfates, and parabens. Safe for kids and pets.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><FaHandSparkles /></div>
                            <h3>Gentle Care</h3>
                            <p>Formulated to protect your skin while keeping your home spotless.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section">
                <div className="container">
                    <Testimonials />
                </div>
            </section>
        </div>
    );
};

export default Home;
