# Resend Implementation Guide

## Overview
We have integrated **Resend** to handle contact form submissions for both:
1.  The main **React Application** (`src/pages/Contact.jsx`)
2.  The **Prototype Website** (`prototype/index.html`)

Since `Resend` requires a secure backend to hold the API key, we created a **Serverless Function** at `/api/send-email.js`.

## 📁 File Structure Changes
-   **`api/send-email.js`**: The backend logic. Receives POST requests, validates data, and sends emails via Resend. It also handles CORS so the Prototype can talk to it.
-   **`src/pages/Contact.jsx`**: Updated to `fetch('/api/send-email')` instead of simulating a delay.
-   **`prototype/script.js`**: Updated `handleFormSubmit` to `fetch('http://localhost:3000/api/send-email')`.

## 🚀 How to Run Locally

### 1. Start the Backend Server (REQUIRED)
The backend handles the email sending. You must run this in a dedicated terminal.

```bash
npm install
npm run server
```
*This will start the server at `http://localhost:3000`.*

### 2. Start the React App
In a **new terminal**, start the frontend.

```bash
npm run dev
```
*The React app (http://localhost:5173) is configured to proxy API requests to the backend server.*

### 2. Testing the Prototype
The prototype is a static HTML file.
1.  Open `prototype/index.html` in your browser.
2.  Ensure your local server (from step 1) is running on port 3000 (or update `script.js` to match the port).
3.  Submit the form.

## ⚠️ Important Notes
-   **API Key**: The API key is currently hardcoded for demonstration (`process.env.VITE_RESEND_API_KEY || '...'`). **In production, strictly use Environment Variables** in your Vercel project settings.
-   **CORS**: The API is configured to allow requests from `*` (anywhere) so the local prototype file can work. In production, you might want to restrict this to your specific domains.
-   **Vercel Deployment**: When you deploy this project to Vercel, the `api/` directory will automatically become serverless functions.
