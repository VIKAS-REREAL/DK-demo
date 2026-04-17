import express from 'express';
import cors from 'cors';
import { Resend } from 'resend';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Load environment variables
dotenv.config(); // Loads .env
dotenv.config({ path: '.env.local' }); // Loads .env.local (standard for Vite projects)

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allow all origins (for prototype)
app.use(express.json());

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY);

// API Route
app.post('/api/send-email', async (req, res) => {
    try {
        const { name, email, message, interest, businessName, phone } = req.body;

        console.log('Received email request:', { name, email });

        // Basic Validation
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Construct email
        let subject = 'New Contact Form Submission';
        let htmlContent = `
            <h1>New Message from ${name}</h1>
            <p><strong>Email:</strong> ${email}</p>
        `;

        if (businessName) {
            subject = `Business Inquiry from ${businessName}`;
            htmlContent += `<p><strong>Business Name:</strong> ${businessName}</p>`;
        }
        if (phone) htmlContent += `<p><strong>Phone:</strong> ${phone}</p>`;
        if (interest) htmlContent += `<p><strong>Interest:</strong> ${interest}</p>`;

        htmlContent += `
            <p><strong>Message:</strong></p>
            <p>${message}</p>
        `;

        // Send email
        const data = await resend.emails.send({
            from: 'Mahakali Eco <onboarding@resend.dev>',
            to: [process.env.CONTACT_EMAIL || 'dkproducts19@gmail.com'], // Updated to use env variable or fallback
            subject: subject,
            html: htmlContent,
            reply_to: email,
        });

        console.log('Email sent successfully:', data);
        res.status(200).json({ success: true, data });

    } catch (error) {
        console.error('Server Error:', error);
        // Include the specific Resend error message if available
        const errorMessage = error.message || 'Failed to send email';
        res.status(500).json({ error: errorMessage, details: error.data || error });
    }
});

// Start Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`- API Endpoint: http://localhost:${port}/api/send-email`);
    
    if (process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY) {
        console.log('✅ Resend API Key detected.');
    } else {
        console.warn('❌ WARNING: No Resend API Key found. Emails will fail.');
        console.log('   Please check your .env.local file.');
    }
});
