/**
 * About Page Component
 * Purpose: Tell the MAHAKALI story and build trust with commercial buyers
 * Business Reason: Establish credibility for wholesale relationships
 * UX: Professional tone, focus on quality, eco-friendliness, and reliability
 */

import { LuSprayCan, LuWashingMachine, LuUtensils, LuFlame, LuHand } from 'react-icons/lu';
import '../styles/About.css';

function About() {


    return (
        <div className="about-page">
            {/* About Hero Band */}
            <div className="about-hero-band">
                <div className="container">
                    <div className="about-hero-band-inner">
                        <h1 className="about-hero-heading">Our Story</h1>
                        <p className="about-hero-sub">
                            From Ahmedabad to commercial kitchens across India — building trust one clean surface at a time.
                        </p>
                    </div>
                </div>
                <div className="about-gold-line" aria-hidden="true" />
            </div>

            <div className="container">
                {/* About Two-Column Content */}
                <div className="about-hero">
                    <div className="about-content">
                        <p className="about-text about-text--lead">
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
                        <div className="about-image-backdrop" aria-hidden="true" />
                        <div className="about-image">
                            <img
                                src="/about_page_image.png"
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
                            <div className="value-icon-circle">
                                <LuSprayCan />
                            </div>
                            <h3>Phenyl</h3>
                            <p>Powerful floor cleaner for sparkling, germ-free surfaces.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon-circle">
                                <LuWashingMachine />
                            </div>
                            <h3>Detergent Liquid</h3>
                            <p>Effective stain removal formula for all fabrics.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon-circle">
                                <LuUtensils />
                            </div>
                            <h3>Dishwash Liquid</h3>
                            <p>Tough grease-cutting action for spotless utensils.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon-circle">
                                <LuFlame />
                            </div>
                            <h3>Toilet Cleaner</h3>
                            <p>Deep-action disinfectant for hygienic bathrooms.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon-circle">
                                <LuHand />
                            </div>
                            <h3>Handwash Liquid</h3>
                            <p>Gentle yet powerful hand hygiene solution.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
