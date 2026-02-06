/**
 * Product Modal Component
 * Purpose: Overlay that scales from the clicked product card
 * Features: Smooth scale transition from card position, glass effect
 * UX: Card transforms into modal, click outside to close
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { HiX, HiChevronLeft, HiChevronRight, HiCheck } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import '../styles/ProductModal.css';

function ProductModal({ product, isOpen, onClose, cardRect }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [animationPhase, setAnimationPhase] = useState('closed');
    const modalRef = useRef(null);

    // Handle open/close animations with card position
    useEffect(() => {
        if (isOpen && product && cardRect) {
            // Set initial position from card
            if (modalRef.current) {
                const modal = modalRef.current;
                modal.style.setProperty('--start-x', `${cardRect.x}px`);
                modal.style.setProperty('--start-y', `${cardRect.y}px`);
                modal.style.setProperty('--start-scale', '0.3');
            }
            setAnimationPhase('opening');
            // Small delay to ensure CSS variables are set
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setAnimationPhase('open');
                });
            });
        }
    }, [isOpen, product, cardRect]);

    // Reset image index when product changes
    useEffect(() => {
        if (product) {
            setCurrentImageIndex(0);
        }
    }, [product]);

    // Autoplay carousel
    useEffect(() => {
        if (animationPhase !== 'open' || !product || product.images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prev) =>
                prev === product.images.length - 1 ? 0 : prev + 1
            );
        }, 3500);

        return () => clearInterval(interval);
    }, [animationPhase, product]);

    // Handle escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                handleClose();
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen]);

    // Prevent body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const handleClose = useCallback(() => {
        setAnimationPhase('closing');
        setTimeout(() => {
            setAnimationPhase('closed');
            onClose();
        }, 350);
    }, [onClose]);

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === product.images.length - 1 ? 0 : prev + 1
        );
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? product.images.length - 1 : prev - 1
        );
    };

    const handleBackdropClick = (e) => {
        if (e.target.classList.contains('modal-backdrop')) {
            handleClose();
        }
    };

    if (!isOpen || !product || animationPhase === 'closed') return null;

    return (
        <div
            className={`modal-backdrop ${animationPhase}`}
            onClick={handleBackdropClick}
        >
            <div
                className={`modal-content ${animationPhase}`}
                ref={modalRef}
            >
                {/* Close Button */}
                <button
                    className="modal-close"
                    onClick={handleClose}
                    aria-label="Close modal"
                >
                    <HiX size={20} />
                </button>

                {/* Image Carousel */}
                <div className="modal-carousel">
                    <div className="carousel-container">
                        <img
                            src={product.images[currentImageIndex]}
                            alt={`${product.name} - Image ${currentImageIndex + 1}`}
                            className="carousel-image"
                        />

                        {/* Carousel Navigation */}
                        {product.images.length > 1 && (
                            <>
                                <button
                                    className="carousel-btn carousel-prev"
                                    onClick={prevImage}
                                    aria-label="Previous image"
                                >
                                    <HiChevronLeft size={24} />
                                </button>
                                <button
                                    className="carousel-btn carousel-next"
                                    onClick={nextImage}
                                    aria-label="Next image"
                                >
                                    <HiChevronRight size={24} />
                                </button>
                            </>
                        )}

                        {/* Carousel Dots */}
                        {product.images.length > 1 && (
                            <div className="carousel-dots">
                                {product.images.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                                        onClick={() => setCurrentImageIndex(index)}
                                        aria-label={`Go to image ${index + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Info */}
                <div className="modal-info">
                    <div className="modal-header">
                        <span className="modal-brand">{product.brand}</span>
                        <h2 className="modal-title">{product.name}</h2>
                    </div>

                    <p className="modal-description">{product.description}</p>

                    <div className="modal-sizes">
                        <span className="section-label">Available Sizes</span>
                        <div className="sizes-list">
                            {product.sizes.map((size) => (
                                <span key={size} className="size-tag">{size}</span>
                            ))}
                        </div>
                    </div>

                    <div className="modal-details-row">
                        <div className="modal-features">
                            <span className="section-label">Features</span>
                            <ul className="features-list">
                                {product.features.slice(0, 3).map((feature, index) => (
                                    <li key={index}>
                                        <HiCheck className="check-icon" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="modal-pros">
                            <span className="section-label">Benefits</span>
                            <ul className="pros-list">
                                {product.pros.slice(0, 3).map((pro, index) => (
                                    <li key={index}>
                                        <span className="pro-bullet">{index + 1}</span>
                                        <span>{pro}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <Link to="/contact" className="modal-cta" onClick={handleClose}>
                        Enquire for Bulk Orders
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ProductModal;
