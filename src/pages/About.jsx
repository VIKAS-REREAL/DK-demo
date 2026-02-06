/**
 * About Page Component
 * Purpose: Tell the MAHAKALI story and build trust with commercial buyers
 * Business Reason: Establish credibility for wholesale relationships
 * UX: Professional tone, focus on quality, eco-friendliness, and reliability
 */

import '../styles/About.css';

function About() {
    const values = [
        {
            title: "Uncompromising Purity",
            description: "Every liter of DK solution is batch-tested in controlled environments to guarantee maximum commercial efficacy."
        },
        {
            title: "Commercial Scale",
            description: "From 1L retail packs to 5L industrial containers, our capacity meets the needs of India's largest hospitality corridors."
        },
        {
            title: "Eco-Core Technology",
            description: "Our formulas are engineered to be high-impact on dirt but low-impact on water systems and biodiversity."
        }
    ];

    return (
        <div className="about-page">
            <div className="container">
                {/* About Hero Section */}
                <div className="about-hero">
                    <div className="about-content">
                        <h1>Nature's Power, Commercial Grade</h1>

                        <p className="about-text">
                            MAHAKALI Eco Clean Solution was established to bridge the gap between
                            effective industrial cleaning and environmental stewardship.
                        </p>

                        <p className="about-text">
                            From our headquarters in Gujarat, we manufacture and distribute the <strong>DK</strong> product
                            line, ensuring that hotels, restaurants, and wholesalers receive consistent,
                            high-quality disinfectants and detergents.
                        </p>

                        <p className="about-text">
                            Our journey started with a simple belief: hygiene should not come at the cost
                            of our natural environment. Today, we supply thousands of liters of specialized
                            cleaning solutions monthly to commercial establishments across western India.
                        </p>
                    </div>

                    <div className="about-image-container">
                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=1000"
                                alt="Commercial kitchen hygiene and cleanliness"
                            />
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="values-section">
                    <h2 className="section-subtitle">Our Commitment</h2>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-item">
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
