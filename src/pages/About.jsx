import React from 'react';
import { FaHeart, FaGlobeAmericas, FaFlask } from 'react-icons/fa';
import './About.css';

/**
 * About Page
 * 
 * WHY: Establishes brand story and builds trust.
 * TONE: Warm, Professional, Eco-conscious.
 */
const About = () => {
    return (
        <div className="about-page">
            <div className="container section">
                <div className="about-intro">
                    <h1>Our Philosophy</h1>
                    <p className="lead-text">
                        At PureFlow Hygiene, we believe that a clean home shouldn't come at the cost of a clean planet.
                        We started with a simple mission: to create effective cleaning products that are safe for your family and sustainable for the earth.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="about-card">
                        <div className="icon-wrapper"><FaHeart /></div>
                        <h3>Family First</h3>
                        <p>Every product is formulated to be non-toxic and safe for children and pets. We treat your home like our own.</p>
                    </div>

                    <div className="about-card">
                        <div className="icon-wrapper"><FaGlobeAmericas /></div>
                        <h3>Eco-Conscious</h3>
                        <p>From biodegradable ingredients to recyclable packaging, every decision we make is rooted in sustainability.</p>
                    </div>

                    <div className="about-card">
                        <div className="icon-wrapper"><FaFlask /></div>
                        <h3>Transparent Science</h3>
                        <p>No hidden chemicals. We use simple, plant-based ingredients and we're proud to tell you exactly what's inside.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
