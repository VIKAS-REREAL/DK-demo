// Initial log to confirm script loaded
console.log("Prototype script loaded.");

/**
 * Function to switch the visible section (Simulating SPA routing)
 * @param {string} sectionId - The ID of the section to show
 */
function showSection(sectionId) {
    // 1. Get all main sections
    const sections = document.querySelectorAll('main section');

    // 2. Hide all sections
    sections.forEach(section => {
        section.style.display = 'none';
        section.classList.remove('active-section');
    });

    // 3. Show the requested section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.classList.add('active-section');
        console.log(`Navigated to: ${sectionId}`);
    } else {
        console.error(`Section not found: ${sectionId}`);
    }
}

/**
 * Function to show the "Coming Soon" popup
 */
function showPopup() {
    const popup = document.getElementById('popup-overlay');
    if (popup) {
        popup.style.display = 'flex'; // Use flex to center the content
    }
}

/**
 * Function to close the popup
 */
function closePopup() {
    const popup = document.getElementById('popup-overlay');
    if (popup) {
        popup.style.display = 'none';
    }
}

/**
 * Handle Contact Form Submission
 * @param {Event} event - The form submit event
 */
async function handleFormSubmit(event) {
    // Prevent the default form submission (page reload)
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const interestInput = document.getElementById('interest');
    const messageInput = document.getElementById('message');
    const submitBtn = event.target.querySelector('button[type="submit"]');

    const originalBtnText = submitBtn.innerText;
    submitBtn.innerText = 'Sending...';
    submitBtn.disabled = true;

    try {
        // NOTE: If testing locally with Prototype on file://, this might fail without a running server on localhost:3000
        // Adjust this URL to your deployed Vercel URL or localhost:3000
        const API_URL = 'http://localhost:3000/api/send-email';

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: nameInput.value,
                email: emailInput.value,
                interest: interestInput.value,
                message: messageInput.value
            }),
        });

        if (response.ok) {
            alert(`Thank you, ${nameInput.value}! Your message has been sent successfully.`);
            document.getElementById('contactForm').reset();
        } else {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to send email');
        }

    } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message. Ensure your backend is running at http://localhost:3000 or update the API_URL in script.js.');
    } finally {
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
    }
}
