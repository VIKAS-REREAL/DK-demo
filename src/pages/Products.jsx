/**
 * Products Page Component
 * Purpose: Display all DK brand products in clean grid layout
 * Business Reason: Allow wholesale buyers to browse product catalog
 * Features:
 *   - Product cards with + icon that scales into overlay modal
 *   - IntersectionObserver-driven badge pills (dot → pill on scroll-into-view)
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowRight, LuPlus } from 'react-icons/lu';
import { products } from '../data';
import ProductModal from '../components/ProductModal';
import '../styles/Products.css';

function Products() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [cardRect, setCardRect] = useState(null);

    // Track which card IDs are currently in the viewport
    const [visibleCards, setVisibleCards] = useState(new Set());

    const cardRefs = useRef({});
    const observerRef = useRef(null);

    // Intersection Observer — watches every card, updates visibleCards
    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                setVisibleCards((prev) => {
                    const next = new Set(prev);
                    entries.forEach((entry) => {
                        const id = Number(entry.target.dataset.productId);
                        if (entry.isIntersecting) {
                            next.add(id);
                        } else {
                            next.delete(id);
                        }
                    });
                    return next;
                });
            },
            {
                threshold: 0.35, // card must be 35% visible before pill expands
            }
        );

        // Observe all current card refs
        Object.values(cardRefs.current).forEach((el) => {
            if (el) observerRef.current.observe(el);
        });

        return () => observerRef.current?.disconnect();
    }, []);

    // Register a card ref and observe it immediately
    const registerCard = useCallback((el, id) => {
        if (!el) return;
        cardRefs.current[id] = el;
        observerRef.current?.observe(el);
    }, []);

    const openModal = (product, cardId) => {
        const cardElement = cardRefs.current[cardId];
        if (cardElement) {
            const rect = cardElement.getBoundingClientRect();
            setCardRect({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
                width: rect.width,
                height: rect.height
            });
        }
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => {
            setSelectedProduct(null);
            setCardRect(null);
        }, 350);
    };

    // Add scroll tracking for the blur effect
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Dynamic blur based on scroll (up to 20px)
    const blurAmount = Math.min(scrollY / 15, 20);
    const opacityAmount = Math.max(1 - scrollY / 600, 0);

    return (
        <div className="products-page">
            {/* Dynamic Hero Section with Background */}
            <div className="products-page-hero">
                <div
                    className="products-page-hero-bg"
                    style={{
                        backgroundImage: `url('/bg-productpage.jpeg')`,
                        filter: `blur(${blurAmount}px)`,
                        transform: `scale(${1 + scrollY / 2000})`, // Subtle zoom out
                        opacity: opacityAmount
                    }}
                />
                <div className="container">
                    <div className="products-header" style={{ opacity: opacityAmount }}>
                        <div className="products-header-left">
                            <h1 className="products-title">The DK Range</h1>
                            <p className="products-description">
                                Premium hygiene solutions engineered for commercial and household excellence.
                                Available in bulk quantities for wholesale distribution.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="products-grid">
                    {products.map((product, index) => {
                        return (
                            <div
                                key={product.id}
                                className="product-card"
                                data-product-id={product.id}
                                ref={(el) => registerCard(el, product.id)}
                                onClick={() => openModal(product, product.id)}
                                style={{ cursor: 'pointer' }}
                            >
                                {/* Product Image */}
                                <div className="product-image-wrapper">
                                    <img
                                        src={product.image}
                                        alt={`${product.name} ${product.variant} - ${product.brand} brand`}
                                        className="product-image"
                                    />
                                    {/* Brand Badge */}
                                    <div className="product-badge">
                                        Brand: {product.brand}
                                    </div>
                                </div>

                                {/* ── Popularity Pill — anchored to card, not image ── */}
                                {product.badge && (
                                    <div
                                        className={`popularity-pill popularity-pill--expanded ${product.badge === 'Most Purchased'
                                            ? 'popularity-pill--hot'
                                            : 'popularity-pill--top'
                                            }`}
                                        aria-label={product.badge}
                                    >
                                        <span className="popularity-pill__dot" />
                                        <span className="popularity-pill__text">
                                            {product.badge === 'Most Purchased' ? '🔥' : '⭐'}&nbsp;{product.badge}
                                        </span>
                                    </div>
                                )}

                                {/* Product Content */}
                                <div className="product-content">
                                    <h3 className="product-name">{product.name}</h3>
                                    {product.variant && (
                                        <span className="product-variant-tag">{product.variant}</span>
                                    )}
                                    <p className="product-description">{product.description}</p>

                                    {/* Footer */}
                                    <div className="product-footer">
                                        <div className="product-sizes">
                                            {product.sizes.map((size) => (
                                                <span key={size} className="product-size">{size}</span>
                                            ))}
                                        </div>

                                        <div className="product-actions">
                                            <Link
                                                to="/contact"
                                                className="btn-learn-more"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Order
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Product Modal */}
            <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={closeModal}
                cardRect={cardRect}
            />
        </div>
    );
}

export default Products;
