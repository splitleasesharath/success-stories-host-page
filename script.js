// Smooth scroll for all buttons
document.querySelectorAll('button, a[href^="#"]').forEach(element => {
    element.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add intersection observer for fade-in animations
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

// Observe all story cards
document.querySelectorAll('.story-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Handle dropdown toggles in navigation
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        e.stopPropagation();
        // This is a placeholder for dropdown functionality
        console.log('Dropdown clicked');
    });
});

// Form validation for email inputs
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            this.style.borderColor = 'red';
        } else {
            this.style.borderColor = '';
        }
    });
});

// Handle share button click
const shareButtons = document.querySelectorAll('.btn-share');
shareButtons.forEach(button => {
    button.addEventListener('click', function() {
        const emailInput = this.closest('.referral-box').querySelector('input[type="email"]');
        if (emailInput && emailInput.value) {
            alert('Referral sent to ' + emailInput.value);
            emailInput.value = '';
        } else {
            alert('Please enter an email address');
        }
    });
});

// Handle submit button click
const submitButtons = document.querySelectorAll('.btn-submit');
submitButtons.forEach(button => {
    button.addEventListener('click', function() {
        const parentBox = this.closest('.import-box');
        const inputs = parentBox.querySelectorAll('input');
        let allFilled = true;

        inputs.forEach(input => {
            if (!input.value) {
                allFilled = false;
            }
        });

        if (allFilled) {
            alert('Listing import request submitted!');
            inputs.forEach(input => input.value = '');
        } else {
            alert('Please fill in all fields');
        }
    });
});

// Handle "Find Your Split Lease" buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    if (button.textContent.includes('Find Your')) {
        button.addEventListener('click', function() {
            // Placeholder for navigation to search page
            console.log('Navigate to search page');
            alert('This would navigate to the search page in the full application');
        });
    }
});

// Handle auth button
const authButton = document.querySelector('.btn-auth');
if (authButton) {
    authButton.addEventListener('click', function() {
        console.log('Auth button clicked');
        alert('This would open the sign in/sign up modal in the full application');
    });
}

// Handle emergency assistance button
const emergencyButton = document.querySelector('.btn-emergency');
if (emergencyButton) {
    emergencyButton.addEventListener('click', function() {
        console.log('Emergency assistance clicked');
        alert('Emergency contact would be triggered here');
    });
}

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        return;
    }

    if (currentScroll > lastScroll) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

header.style.transition = 'transform 0.3s ease';

// Console log for debugging
console.log('Split Lease Success Stories page loaded successfully');

// Add loading class to images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });

    img.addEventListener('error', function() {
        console.warn('Image failed to load:', this.src);
        this.style.opacity = '0.5';
    });
});

// Handle radio button changes
document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', function() {
        console.log('Contact method changed to:', this.value);
    });
});

// Lazy loading effect for story cards
const storyCards = document.querySelectorAll('.story-card');
let delay = 0;

storyCards.forEach((card, index) => {
    setTimeout(() => {
        card.style.animationDelay = `${index * 0.1}s`;
    }, delay);
    delay += 100;
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open dropdowns or modals
        console.log('Escape pressed');
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
});
