// ===================================
// DEATHBYANARCHY. - Main JavaScript
// Minimal Luxury Interactions
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initScrollReveal();
    initFormHandlers();
    initPageTransitions();
});

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-scroll="reveal"], [data-reveal], .statement, .gallery-block');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => observer.observe(el));
}

// ===================================
// FORM HANDLERS
// ===================================
function initFormHandlers() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    console.log('Form submitted:', data);
    
    const submitBtn = e.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'SENT';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        e.target.reset();
    }, 2000);
}

// ===================================
// PAGE TRANSITIONS
// ===================================
function initPageTransitions() {
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === window.location.pathname) return;
            
            e.preventDefault();
            
            document.body.style.transition = 'opacity 0.3s ease';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.4s ease';
            document.body.style.opacity = '1';
        }, 50);
    });
}

// ===================================
// CONSOLE BRANDING
// ===================================
console.log('%cDEATHBYANARCHY.', 'font-size: 24px; font-weight: 400; color: #ffffff; letter-spacing: 2px;');
console.log('%cVERY LIMITED QUANTITIES', 'font-size: 12px; color: #999999;');
