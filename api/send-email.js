import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY);

export default async function handler(request, response) {
    // CORS Headers - allow requests from anywhere (for prototype) or restricted domains
    response.setHeader('Access-Control-Allow-Credentials', true);
    response.setHeader('Access-Control-Allow-Origin', '*'); // Allow all origins for prototype usage
    response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    response.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    // Handle OPTIONS method for CORS preflight
    if (request.method === 'OPTIONS') {
        response.status(200).end();
        return;
    }

    if (request.method !== 'POST') {
        return response.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { name, email, message, interest, businessName, phone } = request.body;

        // Basic Validation
        if (!name || !email || !message) {
            return response.status(400).json({ error: 'Missing required fields' });
        }

        // Construct the email content
        // Determine if it's from the React App (has businessName/phone) or Prototype (interest)
        let subject = 'New Contact Form Submission';
        let htmlContent = `
      <h1>New Message from ${name}</h1>
      <p><strong>Email:</strong> ${email}</p>
    `;

        if (businessName) {
            subject = `Business Inquiry from ${businessName}`;
            htmlContent += `<p><strong>Business Name:</strong> ${businessName}</p>`;
        }

        if (phone) {
            htmlContent += `<p><strong>Phone:</strong> ${phone}</p>`;
        }

        if (interest) {
            htmlContent += `<p><strong>Interest:</strong> ${interest}</p>`;
        }

        htmlContent += `
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `;

        // Send the email
        const data = await resend.emails.send({
            from: 'Mahakali Eco <onboarding@resend.dev>', // Use validated domain or resend default for testing
            to: [process.env.CONTACT_EMAIL || 'dkproducts19@gmail.com'], // Updated to use env variable or fallback
            subject: subject,
            html: htmlContent,
            reply_to: email, // Allow replying directly to the sender
        });

        return response.status(200).json({ success: true, data });
    } catch (error) {
        console.error('Resend Error:', error);
        return response.status(500).json({ 
            error: error.message || 'Failed to send email', 
            details: error.data || error 
        });
    }
}
