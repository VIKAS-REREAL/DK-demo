import React from 'react';
import { Link } from 'react-router-dom';
import { FaInfoCircle } from 'react-icons/fa';
import './Products.css';

// Product Data utilizing exact filenames from /public
const PRODUCTS = [
    {
        id: 1,
        name: "All-in-One Detergent",
        image: "/all-in-one-liquid-detergent-big.png",
        desc: "A versatile cleaning solution for everyday laundry needs. Keeps clothes fresh and soft."
    },
    {
        id: 2,
        name: "Pure Bleach",
        image: "/bleach-big.png",
        desc: "Powerful disinfection for surfaces and whitening for fabrics. Effective against germs."
    },
    {
        id: 3,
        name: "Eco Dishwash",
        image: "/dishwash-liquid-green.png",
        desc: "Plant-based formula that cuts through grease easily while remaining gentle on your skin."
    },
    {
        id: 4,
        name: "Floor Cleaner",
        image: "/floor-clener-big.png",
        desc: "Leaves your floors sparkling clean with a refreshing, long-lasting natural fragrance."
    },
    {
        id: 5,
        name: "Gentle Handwash",
        image: "/handwash-liquid-big.png",
        desc: "Moisturizing hand wash that kills germs without drying out your skin. Suitable for frequent use."
    },
    {
        id: 6,
        name: "Toilet Cleaner",
        image: "/toilet-clener-big.png",
        desc: "Advanced formula for deep cleaning. Removes stains and eliminates 99.9% of bacteria."
    },
];

/**
 * Products Page
 * 
 * WHY: showcases the range of solutions.
 * 
 * UX:
 * - Clean Grid Layout
 * - "Know More" directs to philosophy (About) rather than purchase, as required.
 */
const Products = () => {
    return (
        <div className="products-page">
            <div className="container section">
                <header className="products-header">
                    <h1>Our Solutions</h1>
                    <p>Explore our range of eco-friendly hygiene products designed for a safer home.</p>
                </header>

                <div className="products-grid">
                    {PRODUCTS.map((product) => (
                        <article key={product.id} className="product-card">
                            <div className="product-image-container">
                                {/* Alt text for accessibility */}
                                <img src={product.image} alt={product.name} loading="lazy" />
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.desc}</p>
                                <Link to="/about" className="btn btn-secondary know-more-btn">
                                    Know More <FaInfoCircle />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;
