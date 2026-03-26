document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobile Menu Toggle ---
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navMenu = document.querySelector('.main-nav');

    if (mobileMenuButton && navMenu) {
        mobileMenuButton.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuButton.classList.toggle('active'); // For animating the button itself (e.g., hamburger to 'x')
            document.body.classList.toggle('no-scroll'); // Prevent scrolling when menu is open
        });

        // Close menu when a navigation link is clicked (useful for single-page sites)
        const navLinks = document.querySelectorAll('.main-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuButton.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // --- 2. Simple Animations (Scroll-based fade-in/slide-up) ---
    // Elements with the 'animate-on-scroll' class will trigger an animation
    // when they enter the viewport. CSS will define the initial state and transition.
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');

    if (animateOnScrollElements.length > 0) {
        const observerOptions = {
            root: null, // Use the viewport as the root
            rootMargin: '0px',
            threshold: 0.1 // Trigger when 10% of the element is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated'); // Add 'animated' class to trigger CSS animation
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, observerOptions);

        animateOnScrollElements.forEach(element => {
            observer.observe(element);
        });
    }

    // --- 3. Form Handling (Anomaly Report Form) ---
    const anomalyForm = document.getElementById('anomalyReportForm'); // Assuming a form with ID 'anomalyReportForm'
    const formMessage = document.getElementById('formMessage');     // Assuming a div for messages with ID 'formMessage'

    if (anomalyForm && formMessage) {
        anomalyForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission to handle it with JS

            // Clear previous messages and reset classes
            formMessage.textContent = '';
            formMessage.className = 'form-message'; // Reset to base class for styling

            // Get form field values
            const anomalyType = anomalyForm.querySelector('#anomalyType')?.value.trim();
            const temporalLocation = anomalyForm.querySelector('#temporalLocation')?.value.trim();
            const description = anomalyForm.querySelector('#description')?.value.trim();
            const contactEmail = anomalyForm.querySelector('#contactEmail')?.value.trim();

            // Basic client-side validation
            if (!anomalyType || !temporalLocation || !description || !contactEmail) {
                formMessage.textContent = 'Please fill in all required fields to report the anomaly.';
                formMessage.classList.add('error');
                return;
            }

            // Simple email format validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(contactEmail)) {
                formMessage.textContent = 'Please enter a valid email address for contact.';
                formMessage.classList.add('error');
                return;
            }

            // Simulate form submission (in a real application, you would send this data to a backend via fetch/XMLHttpRequest)
            // For now, we'll just display a success message and log to console.
            console.log('Anomaly Report Data:', {
                anomalyType,
                temporalLocation,
                description,
                contactEmail
            });

            formMessage.textContent = 'Anomaly detected and reported! Our Chrono-Specialists are on their way to investigate.';
            formMessage.classList.add('success');

            // Optionally, clear the form fields after successful submission
            anomalyForm.reset();

            // Scroll to the message to ensure user sees it
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // --- Dynamic Copyright Year ---
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // --- Scroll-to-Top Button ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    if (scrollToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) { // Show button after scrolling down 400px
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        // Scroll to top on click
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Smooth scroll animation
            });
        });
    }

}); // End DOMContentLoaded listener