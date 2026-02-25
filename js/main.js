// ===================================
// DEATHBYANARCHY. - Main JavaScript
// Brutalist Interactions & Animations
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initCursor();
    initScrollReveal();
    initAmbientAudio();
    initFormHandlers();
    initPageTransitions();
});

// ===================================
// CUSTOM CURSOR
// ===================================
function initCursor() {
    const cursor = document.querySelector('.cursor-glow');
    
    if (!cursor) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Hover interactions
    const interactiveElements = document.querySelectorAll('a, button, input, textarea');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.borderColor = 'var(--color-red)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.borderColor = 'var(--color-white)';
        });
    });
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-scroll="reveal"], [data-reveal], .statement, .gallery-block');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => observer.observe(el));
}

// ===================================
// AMBIENT AUDIO (Landing Page)
// ===================================
function initAmbientAudio() {
    const audio = document.getElementById('ambient-audio');
    
    if (!audio) return;
    
    // Auto-play with user interaction fallback
    const playAudio = () => {
        audio.volume = 0.3;
        audio.play().catch(err => {
            console.log('Audio autoplay prevented:', err);
        });
        
        // Remove event listeners after first interaction
        document.removeEventListener('click', playAudio);
        document.removeEventListener('keydown', playAudio);
    };
    
    // Try to autoplay, fallback to first interaction
    playAudio();
    document.addEventListener('click', playAudio, { once: true });
    document.addEventListener('keydown', playAudio, { once: true });
}

// ===================================
// FORM HANDLERS
// ===================================
function initFormHandlers() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Form field animations
    const formInputs = document.querySelectorAll('input, textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateX(5px)';
            input.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateX(0)';
        });
    });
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
    
    // Show glitch success effect
    const submitBtn = e.target.querySelector('.submit-btn');
    submitBtn.textContent = 'SENT';
    submitBtn.style.backgroundColor = 'var(--color-red)';
    submitBtn.style.color = 'var(--color-white)';
    submitBtn.style.borderColor = 'var(--color-red)';
    
    setTimeout(() => {
        submitBtn.textContent = 'SEND';
        submitBtn.style.backgroundColor = 'var(--color-white)';
        submitBtn.style.color = 'var(--color-black)';
        submitBtn.style.borderColor = 'var(--color-white)';
        e.target.reset();
    }, 2000);
}

// ===================================
// PAGE TRANSITIONS
// ===================================
function initPageTransitions() {
    const links = document.querySelectorAll('a[href^="/"]:not([target="_blank"]), a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Skip if it's the same page
            if (href === window.location.pathname) return;
            
            e.preventDefault();
            
            // Fade out effect
            document.body.style.transition = 'opacity 0.4s ease';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = href;
            }, 400);
        });
    });
    
    // Fade in on page load
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.6s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
}

// ===================================
// NAV LINK GLITCH EFFECT
// ===================================
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        createGlitchEffect(link);
    });
});

function createGlitchEffect(element) {
    const text = element.getAttribute('data-text');
    const linkText = element.querySelector('.link-text');
    
    let glitchInterval;
    let count = 0;
    
    glitchInterval = setInterval(() => {
        if (count > 5) {
            clearInterval(glitchInterval);
            linkText.textContent = text;
            return;
        }
        
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
        const glitched = text.split('').map(char => {
            return Math.random() > 0.7 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char;
        }).join('');
        
        linkText.textContent = glitched;
        count++;
    }, 50);
}

// ===================================
// PRODUCT HOVER EFFECTS
// ===================================
const productItems = document.querySelectorAll('.product-item');

productItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px)';
        item.style.transition = 'transform 0.4s ease';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
    });
});

// ===================================
// ACQUIRE BUTTON INTERACTION
// ===================================
const acquireButtons = document.querySelectorAll('.acquire-btn');

acquireButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Glitch effect on click
        const originalText = btn.textContent;
        let flashCount = 0;
        
        const flashInterval = setInterval(() => {
            btn.textContent = flashCount % 2 === 0 ? 'ACQUIRED' : originalText;
            flashCount++;
            
            if (flashCount > 6) {
                clearInterval(flashInterval);
                btn.textContent = originalText;
                
                // Show notification (could be replaced with actual cart functionality)
                console.log('Product acquisition initiated');
            }
        }, 100);
    });
});

// ===================================
// PARALLAX SCROLL EFFECT
// ===================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const scrollDelta = currentScroll - lastScroll;
    
    // Parallax for gallery images
    const galleryBlocks = document.querySelectorAll('.gallery-block img');
    
    galleryBlocks.forEach((img, index) => {
        const speed = (index % 2 === 0) ? 0.5 : -0.3;
        const yPos = scrollDelta * speed;
        
        if (img.style.transform) {
            const currentTransform = img.style.transform;
            img.style.transform = currentTransform + ` translateY(${yPos}px)`;
        } else {
            img.style.transform = `translateY(${yPos}px)`;
        }
    });
    
    lastScroll = currentScroll;
});

// ===================================
// KEYBOARD NAVIGATION
// ===================================
document.addEventListener('keydown', (e) => {
    // ESC key to return to home
    if (e.key === 'Escape' && window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        window.location.href = 'index.html';
    }
});

// ===================================
// CONSOLE BRANDING
// ===================================
console.log('%cDEATHBYANARCHY.', 'font-size: 48px; font-weight: bold; color: #ff0000; text-shadow: 0 0 10px rgba(255,0,0,0.5);');
console.log('%cNO RULES. NO LIMITS. ONLY CHAOS.', 'font-size: 16px; color: #ffffff; letter-spacing: 2px;');
console.log('%c\nVERY LIMITED QUANTITIES', 'font-size: 12px; color: #808080;');

// ===================================
// NOISE ANIMATION VARIATION
// ===================================
const noiseOverlay = document.querySelector('.noise-overlay');

if (noiseOverlay) {
    setInterval(() => {
        noiseOverlay.style.opacity = Math.random() * 0.3 + 0.5;
    }, 100);
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Reduce animations if user prefers reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
    });
}
