/* ============================================
   SMOOTH SCROLL TO FORM
   ============================================ */

function scrollToForm() {
    const formSection = document.getElementById('cta-form');
    formSection.scrollIntoView({ behavior: 'smooth' });
}

/* ============================================
   FORM HANDLING
   ============================================ */

function handleFormSubmit(event) {
    event.preventDefault();

    const form = document.getElementById('booking-form');
    const successMessage = document.getElementById('form-success');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const needInput = document.getElementById('need');

    // Validation
    if (!nameInput.value.trim()) {
        showError(nameInput, 'Proszę wpisać imię');
        return;
    }

    if (!phoneInput.value.trim()) {
        showError(phoneInput, 'Proszę wpisać numer telefonu');
        return;
    }

    if (!needInput.value) {
        showError(needInput, 'Proszę wybrać opcję');
        return;
    }

    // Create FormData
    const formData = new FormData(form);
    const data = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim() || 'not provided',
        need: needInput.value,
        timestamp: new Date().toISOString()
    };

    // Simulate form submission (in production, send to backend)
    console.log('Form Data:', data);

    // Show success message
    form.style.display = 'none';
    successMessage.style.display = 'block';

    // Optional: Send to backend (example)
    // sendFormToBackend(data);

    // Reset form after 5 seconds (in case user wants to submit another)
    setTimeout(() => {
        form.reset();
    }, 5000);
}

function showError(input, message) {
    // Remove existing error
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add error styling
    input.style.borderColor = '#e74c3c';
    input.style.backgroundColor = '#fadbd8';

    // Show error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '4px';
    input.parentElement.appendChild(errorDiv);

    // Remove error on focus
    input.addEventListener('focus', () => {
        input.style.borderColor = '';
        input.style.backgroundColor = '';
        const error = input.parentElement.querySelector('.error-message');
        if (error) error.remove();
    });
}

/* ============================================
   FAQ ACCORDION
   ============================================ */

function toggleFaq(button) {
    const faqAnswer = button.nextElementSibling;
    const isOpen = faqAnswer.classList.contains('open');

    // Close all open FAQs
    const allFaqs = document.querySelectorAll('.faq-item');
    allFaqs.forEach(item => {
        const answer = item.querySelector('.faq-answer');
        const question = item.querySelector('.faq-question');
        answer.classList.remove('open');
        question.classList.remove('active');
    });

    // Open clicked FAQ if it wasn't open
    if (!isOpen) {
        faqAnswer.classList.add('open');
        button.classList.add('active');
    }
}

/* ============================================
   TESTIMONIALS CAROUSEL
   ============================================ */

let currentTestimonialIndex = 0;

function initCarousel() {
    const carousel = document.getElementById('testimonials-carousel');
    const testimonials = carousel.querySelectorAll('.testimonial');
    const dotsContainer = document.getElementById('carousel-dots');

    // Create dots
    testimonials.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (index === 0) dot.classList.add('active');
        dot.onclick = () => showTestimonial(index);
        dotsContainer.appendChild(dot);
    });

    // Auto-advance carousel every 8 seconds
    setInterval(() => {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
        showTestimonial(currentTestimonialIndex);
    }, 8000);
}

function showTestimonial(index) {
    const carousel = document.getElementById('testimonials-carousel');
    const testimonials = carousel.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.carousel-dot');

    // Hide all testimonials
    testimonials.forEach(testimonial => {
        testimonial.style.display = 'none';
    });

    // Show current testimonial
    testimonials[index].style.display = 'block';

    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');

    currentTestimonialIndex = index;
}

/* ============================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ============================================ */

function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe benefit cards
    document.querySelectorAll('.benefit-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe problem items
    document.querySelectorAll('.problem-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });

    // Observe steps
    document.querySelectorAll('.step').forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(step);
    });
}

/* ============================================
   ACTIVE LINK HIGHLIGHTING
   ============================================ */

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

/* ============================================
   MOBILE MENU (if needed in future)
   ============================================ */

function initMobileMenu() {
    // This can be expanded for mobile menu functionality
}

/* ============================================
   LAZY LOADING IMAGES
   ============================================ */

function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

/* ============================================
   FORM INPUT FORMATTING
   ============================================ */

function initFormFormatting() {
    const phoneInput = document.getElementById('phone');

    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            // Remove non-numeric characters except +
            let value = e.target.value.replace(/[^\d+\s-]/g, '');

            // Format Polish phone number
            if (value.length > 0) {
                // Simple formatting
                value = value.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
            }

            e.target.value = value;
        });
    }
}

/* ============================================
   INITIALIZE ALL FUNCTIONS ON DOM READY
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Access Harmony landing page loaded');

    // Initialize components
    initCarousel();
    initIntersectionObserver();
    initLazyLoading();
    initFormFormatting();

    // Keyboard accessibility for FAQ
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFaq(button);
            }
        });
    });

    // Track form conversions (for analytics)
    const form = document.getElementById('booking-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            // Send analytics event (example for Google Analytics)
            if (window.gtag) {
                gtag('event', 'generate_lead', {
                    'value': 200,
                    'currency': 'PLN'
                });
            }
        });
    }
});

/* ============================================
   UTILITY: GET QUERY PARAMETERS
   ============================================ */

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/* ============================================
   UTILITY: TRACK PAGE ANALYTICS
   ============================================ */

function trackPageEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);

    // Send to analytics service (example)
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
}

/* ============================================
   ACCESSIBILITY: SKIP TO MAIN CONTENT
   ============================================ */

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && e.ctrlKey) {
        const mainContent = document.querySelector('main') || document.querySelector('section');
        if (mainContent) {
            mainContent.focus();
        }
    }
});
