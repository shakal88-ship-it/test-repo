// Nawigacja responsywna
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeContactForm();
    initializeScrollAnimations();
});

// Inicjalizacja nawigacji
function initializeNavigation() {
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Podświetlanie aktywnego linku na podstawie bieżącej strony
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Inicjalizacja formularza kontaktowego
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Zbieranie danych z formularza
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Walidacja formularza
        if (!validateForm(formData)) {
            showFormMessage('Proszę wypełnić wszystkie wymagane pola.', 'error');
            return;
        }

        // Symulacja wysyłania formularza
        submitForm(formData);
    });
}

// Walidacja formularza
function validateForm(data) {
    // Walidacja imienia
    if (!data.name || data.name.trim() === '') {
        return false;
    }

    // Walidacja emaila
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        return false;
    }

    // Walidacja tematu
    if (!data.subject || data.subject === '') {
        return false;
    }

    // Walidacja wiadomości
    if (!data.message || data.message.trim() === '') {
        return false;
    }

    return true;
}

// Wysyłanie formularza
function submitForm(data) {
    const form = document.getElementById('contactForm');

    // W rzeczywistym scenariuszu, dane byłyby wysłane na serwer
    // Na potrzeby demo, symulujemy sukces

    // Wyłączanie przycisku
    const submitBtn = form.querySelector('.submit-button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Wysyłanie...';
    submitBtn.disabled = true;

    // Symulacja opóźnienia sieciowego
    setTimeout(() => {
        // Wyświetlanie wiadomości o sukcesie
        showFormMessage('Dziękujemy! Twoja wiadomość została wysłana. Skontaktujemy się z Tobą wkrótce.', 'success');

        // Resetowanie formularza
        form.reset();

        // Przywracanie przycisku do stanu normalnego
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // Ukrycie wiadomości po 5 sekundach
        setTimeout(() => {
            const messageDiv = document.getElementById('formMessage');
            messageDiv.style.display = 'none';
        }, 5000);
    }, 1000);
}

// Wyświetlanie wiadomości formularza
function showFormMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.textContent = message;
    messageDiv.className = 'form-message ' + type;
    messageDiv.style.display = 'block';
}

// Inicjalizacja animacji scrollowych
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Obserwowanie elementów do animacji
    const animatedElements = document.querySelectorAll(
        '.service-card, .info-item, .hours-item, .value-card, .team-member, .contact-info-box'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Smooth scrolling dla linków
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');

        // Sprawdzenie czy to link do sekcji na tej samej stronie
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
});

// Funkcja do liczenia czasu czytania artykułu (opcjonalna, dla przyszłych funkcji)
function calculateReadTime(text) {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
}

// Zapamiętywanie preferencji użytkownika (localStorage)
function saveUserPreference(key, value) {
    try {
        localStorage.setItem('protire_' + key, JSON.stringify(value));
    } catch (e) {
        console.warn('Nie można zapisać preferencji:', e);
    }
}

function getUserPreference(key, defaultValue) {
    try {
        const stored = localStorage.getItem('protire_' + key);
        return stored ? JSON.parse(stored) : defaultValue;
    } catch (e) {
        return defaultValue;
    }
}

// Logowanie kontaktu dla analityki (opcjonalne)
function trackContactFormSubmission(data) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'contact_form_submission', {
            'event_category': 'engagement',
            'event_label': data.subject
        });
    }
}

// Obsługa zmian rozmiaru okna
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Logika do wykonania po zmianie rozmiaru
        console.log('Okno zostało zmienione');
    }, 250);
});

// Automatyczne ustawianie roku w footerze
function updateFooterYear() {
    const yearElements = document.querySelectorAll('.footer-year');
    const currentYear = new Date().getFullYear();

    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

// Inicjalizacja przy załadowaniu DOM
document.addEventListener('DOMContentLoaded', function() {
    updateFooterYear();
});

// Obsługa linków do telefonowania
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.href.startsWith('tel:')) {
        // Użytkownik klika na numer telefonu
        const phone = e.target.href.replace('tel:', '');
        console.log('Kliknięto numer telefonu:', phone);
    }
});

// Obsługa linków do emaila
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.href.startsWith('mailto:')) {
        const email = e.target.href.replace('mailto:', '');
        console.log('Kliknięto link emaila:', email);
    }
});

// Pobieranie bieżącej godziny i wyświetlenie statusu (otwarty/zamknięty)
function updateBusinessStatus() {
    const statusElement = document.getElementById('business-status');
    if (!statusElement) return;

    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hour + minutes / 60;

    let isOpen = false;
    let status = '';

    // Godziny: 7:00-19:00 (Pn-Pt), 8:00-17:00 (Sb), zamknięte (Nd)
    if (day === 0) {
        status = 'Zamknięte';
    } else if (day >= 1 && day <= 5) {
        isOpen = currentTime >= 7 && currentTime <= 19;
        status = isOpen ? 'Otwarte' : 'Zamknięte';
    } else if (day === 6) {
        isOpen = currentTime >= 8 && currentTime <= 17;
        status = isOpen ? 'Otwarte' : 'Zamknięte';
    }

    statusElement.textContent = status;
    statusElement.className = isOpen ? 'status-open' : 'status-closed';
}

// Formatowanie numeru telefonu
function formatPhoneNumber(phoneNumber) {
    const cleaned = phoneNumber.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{2})(\d{3})(\d{3})(\d{3})$/);
    if (match) {
        return `+${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
    }
    return phoneNumber;
}

// Powiadomienie o pliku cookie (opcjonalne)
function showCookieNotice() {
    const cookieNotice = localStorage.getItem('cookie_notice_dismissed');
    if (!cookieNotice) {
        // Tutaj można dodać kod do wyświetlenia powiadomienia o cookies
        console.log('Powiadomienie o cookies - powinno być wyświetlone na stronie');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    showCookieNotice();
    updateBusinessStatus();
});

// Obsługa błędów JavaScript
window.addEventListener('error', function(e) {
    console.error('Błąd JavaScript:', e.error);
    // W produkcji: wysłanie raportu o błędzie na serwer
});

// Optymalizacja wydajności - lazy loading obrazów
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
