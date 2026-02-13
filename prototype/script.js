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
function handleFormSubmit(event) {
    // Prevent the default form submission (page reload)
    event.preventDefault();

    // In a real app, we would send data to a server here.
    // For prototype, just show an alert.

    const nameInput = document.getElementById('name');
    const name = nameInput ? nameInput.value : 'User';

    alert(`Thank you, ${name}! Your message has been "sent" (Prototype Simulation).`);

    // Reset the form
    document.getElementById('contactForm').reset();
}
