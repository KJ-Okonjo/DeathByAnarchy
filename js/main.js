// ===================================
// DEATHBYANARCHY. - Main JavaScript
// Underground Luxury Streetwear
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initMenu();
    initFormHandlers();
    initPageTransitions();
});

// ===================================
// MENU FUNCTIONALITY
// ===================================
function initMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const sideMenu = document.getElementById('sideMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sideMenu.classList.add('active');
            menuOverlay.classList.add('active');
        });
    }
    
    if (menuClose) {
        menuClose.addEventListener('click', closeMenu);
    }
    
    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMenu);
    }
    
    function closeMenu() {
        if (sideMenu) sideMenu.classList.remove('active');
        if (menuOverlay) menuOverlay.classList.remove('active');
    }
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
            
            document.body.style.transition = 'opacity 0.2s ease';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = href;
            }, 200);
        });
    });
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.3s ease';
            document.body.style.opacity = '1';
        }, 50);
    });
}

// ===================================
// CONSOLE BRANDING
// ===================================
console.log('%cDEATHBYANARCHY.', 'font-size: 20px; font-weight: 400; color: #ffffff;');
console.log('%cVERY LIMITED QUANTITIES', 'font-size: 10px; color: #999999;');
