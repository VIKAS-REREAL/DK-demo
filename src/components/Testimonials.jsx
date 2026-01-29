import React, { useState, useEffect } from 'react';
import { FaStar, FaUserCircle } from 'react-icons/fa';
import './Testimonials.css';

const TESTIMONIALS_DATA = [
    {
        id: 1,
        name: "Sarah Jenkins",
        message: "I love that I can clean my home without worrying about harsh chemicals. PureFlow smells amazing and natural!",
        rating: 5
    },
    {
        id: 2,
        name: "Michael Chen",
        message: "Finally, a product that is safe for my pets and actually cleans well. The packaging is minimal too.",
        rating: 5
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        message: "Gentle on hands but tough on stains. I've switched all my cleaning supplies to PureFlow.",
        rating: 4
    }
];

/**
 * Testimonials Component
 * 
 * WHY: Builds trust with potential users by showing social proof.
 * WHAT IT SOLVES: "Is this product good?" validation.
 * 
 * HOW:
 * - Uses setInterval for auto-sliding (calm motion)
 * - Pure CSS transitions for smooth fading
 */
const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Auto-slide every 5 seconds
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === TESTIMONIALS_DATA.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="testimonials-section">
            <h3>What Our Customers Say</h3>
            <div className="testimonial-slider">
                {TESTIMONIALS_DATA.map((item, index) => (
                    <div
                        key={item.id}
                        className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
                        aria-hidden={index !== currentIndex}
                    >
                        <div className="user-icon">
                            <FaUserCircle />
                        </div>
                        <p className="message">"{item.message}"</p>
                        <div className="rating">
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} className={i < item.rating ? 'star-filled' : 'star-empty'} />
                            ))}
                        </div>
                        <p className="name">- {item.name}</p>
                    </div>
                ))}
            </div>

            {/* Dots Indicator */}
            <div className="dots-container">
                {TESTIMONIALS_DATA.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Go to testimonial ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
