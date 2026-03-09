import express from 'express';
import cors from 'cors';
import { Resend } from 'resend';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Load environment variables
dotenv.config();

const app = express();
const port = 3000;

// Middleware
app.use(cors()); // Allow all origins (for prototype)
app.use(express.json());

// Initialize Resend
// NOTE: In production, use process.env.VITE_RESEND_API_KEY
const resend = new Resend(process.env.VITE_RESEND_API_KEY || 're_RemWRLMb_6cf9LBa1XRKHafmwa1A4r5bj');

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
            to: ['delivered@resend.dev'], // Send to yourself/test account
            subject: subject,
            html: htmlContent,
            reply_to: email,
        });

        console.log('Email sent successfully:', data);
        res.status(200).json({ success: true, data });

    } catch (error) {
        console.error('Server Error:', error);
        res.status(500).json({ error: 'Failed to send email', details: error.message });
    }
});

// Start Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`- API Endpoint: http://localhost:${port}/api/send-email`);
});
