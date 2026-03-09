/**
 * About Page Component
 * Purpose: Tell the MAHAKALI story and build trust with commercial buyers
 * Business Reason: Establish credibility for wholesale relationships
 * UX: Professional tone, focus on quality, eco-friendliness, and reliability
 */

import '../styles/About.css';

function About() {


    return (
        <div className="about-page">
            <div className="container">
                {/* About Hero Section */}
                <div className="about-hero">
                    <div className="about-content">
                        <h1>Welcome to Mahakali Eco Clean Solutions</h1>

                        <p className="about-text">
                            At Mahakali Eco Clean Solutions, we believe every home deserves the best — clean, hygienic, and safe living spaces created with products you can trust. Based in Ahmedabad, Gujarat, we are a dedicated manufacturer and supplier of premium eco-friendly home cleaning liquids, proudly serving households, retailers, hotels, and restaurants across the region.
                        </p>

                        <p className="about-text">
                            We offer wholesale rates for bulk buyers, retailers, and distributors, as well as affordable retail packs for everyday household use. Our products are crafted with eco-conscious formulas — tough on dirt, gentle on the planet, and kind on your pocket.
                        </p>

                        <p className="about-text">
                            <strong>📍 Located in Ahmedabad, Gujarat — serving customers across the city and beyond.</strong>
                        </p>
                    </div>

                    <div className="about-image-container">
                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=1000"
                                alt="Eco-friendly cleaning products Mahakali Ahmedabad"
                            />
                        </div>
                    </div>
                </div>

                {/* Values Section changed to Products summary */}
                <div className="values-section">
                    <h2 className="section-subtitle">Our Core Products</h2>
                    <div className="values-grid">
                        <div className="value-item">
                            <h3>🧴 Phenyl</h3>
                            <p>Powerful floor cleaner for sparkling, germ-free surfaces.</p>
                        </div>
                        <div className="value-item">
                            <h3>🫧 Detergent Liquid</h3>
                            <p>Effective stain removal formula for all fabrics.</p>
                        </div>
                        <div className="value-item">
                            <h3>🍽️ Dishwash Liquid</h3>
                            <p>Tough grease-cutting action for spotless utensils.</p>
                        </div>
                        <div className="value-item">
                            <h3>🚽 Toilet Cleaner</h3>
                            <p>Deep-action disinfectant for hygienic bathrooms.</p>
                        </div>
                        <div className="value-item">
                            <h3>🙌 Handwash Liquid</h3>
                            <p>Gentle yet powerful hand hygiene solution.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
