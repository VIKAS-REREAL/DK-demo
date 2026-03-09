/**
 * Contact Page Component
 * Purpose: Allow wholesale buyers to submit bulk order enquiries
 * Business Reason: Primary lead generation for commercial customers
 * UX: Business-focused form fields, clear contact information
 * Email Integration: Uses Resend API (no backend server needed)
 */

import { useState } from 'react';
import { HiPhone, HiMail, HiLocationMarker, HiCheckCircle } from 'react-icons/hi';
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
                throw new Error('Failed to send email');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message. Please try again later.');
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
                                        <HiPhone />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Call Us</h4>
                                        <p>{contactInfo.phone1}</p>
                                        <p>{contactInfo.phone2}</p>
                                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-secondary)' }}>
                                            Calling Time: {contactInfo.callingTime}
                                        </p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <HiMail />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Email Us</h4>
                                        <p><a href={`mailto:${contactInfo.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{contactInfo.email}</a></p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <HiLocationMarker />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Godown Address</h4>
                                        <p>{contactInfo.address}</p>
                                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-secondary)', marginTop: '4px' }}>
                                            Shop Time: {contactInfo.shopTime}
                                        </p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <HiLocationMarker />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Factory Address</h4>
                                        <p>{contactInfo.factoryAddress}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form or Success Message */}
                        {!isSubmitted ? (
                            <div className="contact-form">
                                <h3>Send Us Your Requirement</h3>
                                <form onSubmit={handleSubmit}>
                                    {/* Name and Business Name */}
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label htmlFor="name" className="form-label">Your Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                className="form-input"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="businessName" className="form-label">Business Name</label>
                                            <input
                                                type="text"
                                                id="businessName"
                                                name="businessName"
                                                className="form-input"
                                                value={formData.businessName}
                                                onChange={handleChange}
                                                required
                                                placeholder="Hotel / Shop Name"
                                            />
                                        </div>
                                    </div>

                                    {/* Phone and Email */}
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label htmlFor="phone" className="form-label">Phone Number</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                className="form-input"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                placeholder="+91 00000 00000"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email" className="form-label">Email Address</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                className="form-input"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="business@example.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="form-group">
                                        <label htmlFor="message" className="form-label">Bulk Requirement Details</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            className="form-textarea"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="Tell us about your bulk requirements..."
                                        />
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
                                    <HiCheckCircle />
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
