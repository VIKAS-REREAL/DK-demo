/**
 * Products Page Component
 * Purpose: Display all DK brand products in clean grid layout
 * Business Reason: Allow wholesale buyers to browse product catalog
 * Features: Product cards with + icon that scales into overlay modal
 */

import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiPlus } from 'react-icons/hi';
import { products } from '../data';
import ProductModal from '../components/ProductModal';
import '../styles/Products.css';

function Products() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [cardRect, setCardRect] = useState(null);
    const cardRefs = useRef({});

    const openModal = (product, cardId) => {
        // Get the clicked card's position for the scale animation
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

    return (
        <div className="products-page">
            <div className="container">
                {/* Page Header */}
                <div className="products-header">
                    <span className="products-badge">Product Catalog</span>
                    <h1 className="products-title">The DK Range</h1>
                    <p className="products-description">
                        Premium hygiene solutions engineered for commercial and household excellence.
                        Available in bulk quantities for wholesale distribution.
                    </p>
                </div>

                {/* Products Grid */}
                <div className="products-grid">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="product-card"
                            ref={(el) => cardRefs.current[product.id] = el}
                        >
                            {/* Product Image */}
                            <div className="product-image-wrapper">
                                <img
                                    src={product.image}
                                    alt={`${product.name} - ${product.brand} brand cleaning product`}
                                    className="product-image"
                                />
                                {/* Brand Badge */}
                                <div className="product-badge">
                                    Brand: {product.brand}
                                </div>
                            </div>

                            {/* Product Content */}
                            <div className="product-content">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-description">{product.description}</p>

                                {/* Footer */}
                                <div className="product-footer">
                                    <div className="product-sizes">
                                        {product.sizes.map((size) => (
                                            <span key={size} className="product-size">{size}</span>
                                        ))}
                                    </div>

                                    <div className="product-actions">
                                        <button
                                            className="product-details-btn"
                                            onClick={() => openModal(product, product.id)}
                                            aria-label={`View details of ${product.name}`}
                                        >
                                            <HiPlus />
                                        </button>

                                        <Link
                                            to="/contact"
                                            className="product-enquiry"
                                            aria-label={`Enquire about ${product.name}`}
                                        >
                                            <HiArrowRight />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Product Modal with card position for animation */}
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
