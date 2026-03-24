/**
 * Contact Page Component
 * Purpose: Allow wholesale buyers to submit bulk order enquiries
 * Business Reason: Primary lead generation for commercial customers
 * UX: Business-focused form fields, clear contact information
 * Email Integration: Uses Resend API (no backend server needed)
 */

import { useState } from 'react';
import { LuPhone, LuMail, LuMapPin, LuCircleCheckBig } from 'react-icons/lu';
import { contactInfo } from '../data';
import '../styles/Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        businessName: '',
        phone: '',
        email: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSubmitted(true);
                setIsLoading(false);
            } else {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to send email');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            alert(`Error: ${error.message}. If you are developing locally, please ensure you are running 'vercel dev'.`);
            setIsLoading(false);
        }
    };

    // Reset form to allow new submission
    const resetForm = () => {
        setFormData({
            name: '',
            businessName: '',
            phone: '',
            email: '',
            message: ''
        });
        setIsSubmitted(false);
    };

    return (
        <div className="contact-page">
            <div className="container">
                <div className="contact-container">
                    <div className="contact-grid">
                        {/* Contact Information */}
                        <div className="contact-info">
                            <h2>Bulk Supply Inquiry</h2>
                            <p className="contact-subtitle">Eco Clean Solution</p>
                            <p className="contact-description">
                                Partner with MAHAKALI for your wholesale hygiene needs.
                                Fill the form to request the DK product catalog and bulk pricing.
                            </p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <LuPhone />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Call Us</h4>
                                        <p>{contactInfo.phone1}</p>
                                        <p style={{ fontSize: 'var(--font-xs)', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                                            Calling Time: {contactInfo.callingTime}
                                        </p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <LuMail />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Email Us</h4>
                                        <p><a href={`mailto:${contactInfo.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{contactInfo.email}</a></p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <LuMapPin />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Shop Address</h4>
                                        <p>{contactInfo.address}</p>
                                        <p style={{ fontSize: 'var(--font-xs)', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                                            Shop Time: {contactInfo.shopTime}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href="https://maps.app.goo.gl/d7voPNq6yXZwe8L68"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="maps-link"
                            >
                                View on Google Maps →
                            </a>
                        </div>

                        {/* Contact Form or Success Message */}
                        {!isSubmitted ? (
                            <div className="contact-form">
                                <h3>Send Your Requirement</h3>
                                <form onSubmit={handleSubmit}>
                                    {/* Name and Business Name */}
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <div className="form-field">
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    className="form-input"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder=" "
                                                />
                                                <label htmlFor="name" className="form-label">Your Name</label>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <div className="form-field">
                                                <input
                                                    type="text"
                                                    id="businessName"
                                                    name="businessName"
                                                    className="form-input"
                                                    value={formData.businessName}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder=" "
                                                />
                                                <label htmlFor="businessName" className="form-label">Business Name</label>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Phone and Email */}
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <div className="form-field">
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    className="form-input"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder=" "
                                                />
                                                <label htmlFor="phone" className="form-label">Phone Number</label>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <div className="form-field">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder=" "
                                                />
                                                <label htmlFor="email" className="form-label">Email Address</label>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="form-group">
                                        <div className="form-field">
                                            <textarea
                                                id="message"
                                                name="message"
                                                className="form-textarea"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                placeholder=" "
                                            />
                                            <label htmlFor="message" className="form-label form-label--textarea">Bulk Requirement Details</label>
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="form-submit"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? 'Sending...' : 'Submit Business Inquiry'}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="success-message">
                                <div className="success-icon">
                                    <LuCircleCheckBig />
                                </div>
                                <h3>Thank You!</h3>
                                <p>We will contact you shortly regarding your bulk order requirement.</p>
                                <button onClick={resetForm} className="btn-reset">
                                    Send Another Message
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
