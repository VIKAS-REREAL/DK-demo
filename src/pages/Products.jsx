/**
 * Products Page Component
 * Purpose: Display all DK brand products in clean grid layout
 * Business Reason: Allow wholesale buyers to browse product catalog
 * UX: Clean cards with hover effects, clear sizing info, easy enquiry access
 */

import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { products } from '../data';
import '../styles/Products.css';

function Products() {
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
                        <div key={product.id} className="product-card">
                            {/* Product Image */}
                            <div className="product-image-wrapper">
                                <img
                                    src={product.image}
                                    alt={`${product.name} - ${product.brand} brand cleaning product`}
                                    className="product-image"
                                />
                                {/* Brand Badge - Always show DK */}
                                <div className="product-badge">
                                    Brand: {product.brand}
                                </div>
                            </div>

                            {/* Product Content */}
                            <div className="product-content">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-description">{product.description}</p>

                                {/* Footer: Sizes and Enquiry */}
                                <div className="product-footer">
                                    {/* Available Sizes: 1L and 5L */}
                                    <div className="product-sizes">
                                        {product.sizes.map((size) => (
                                            <span key={size} className="product-size">{size}</span>
                                        ))}
                                    </div>

                                    {/* Enquire Button */}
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
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Products;
