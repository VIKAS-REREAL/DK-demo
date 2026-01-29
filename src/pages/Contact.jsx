import React, { useState } from 'react';
import { FaPaperPlane, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import './Contact.css';

/**
 * Contact Page
 * 
 * WHY: Provides a way for users to reach out. 
 * LOGIC: Client-side validation. Simulates submission by hiding form and showing success.
 */
const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "We'd love to know your name!";
        if (!formData.email.trim()) newErrors.email = "Please provide an email so we can reply.";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "That doesn't look like a valid email.";
        if (!formData.phone.trim()) newErrors.phone = "A phone number helps us reach you faster.";
        if (!formData.message.trim()) newErrors.message = "Don't forget to type your message!";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Simulate API call
            setTimeout(() => {
                setIsSubmitted(true);
                setFormData({ name: '', email: '', phone: '', message: '' });
            }, 500);
        }
    };

    if (isSubmitted) {
        return (
            <div className="contact-page">
                <div className="container section success-message">
                    <div className="success-icon"><FaPaperPlane /></div>
                    <h2>Message Sent!</h2>
                    <p>Thank you for reaching out. We'll get back to you shortly.</p>
                    <button className="btn btn-secondary" onClick={() => setIsSubmitted(false)}>
                        Send Another Message
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="contact-page">
            <div className="container section contact-container">
                <div className="contact-info">
                    <h1>Get in Touch</h1>
                    <p>Have questions about our products? We're here to help.</p>

                    <div className="info-item">
                        <FaEnvelope className="info-icon" />
                        <span>hello@pureflowhygiene.com</span>
                    </div>
                    <div className="info-item">
                        <FaPhoneAlt className="info-icon" />
                        <span>+1 (555) 123-4567</span>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={errors.name ? 'error' : ''}
                            placeholder="Your Name"
                        />
                        {errors.name && <span className="error-msg">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'error' : ''}
                            placeholder="you@example.com"
                        />
                        {errors.email && <span className="error-msg">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Phone</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={errors.phone ? 'error' : ''}
                            placeholder="(555) 123-4567"
                        />
                        {errors.phone && <span className="error-msg">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            className={errors.message ? 'error' : ''}
                            placeholder="How can we help you?"
                        ></textarea>
                        {errors.message && <span className="error-msg">{errors.message}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary submit-btn">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
