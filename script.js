// =============================================
// SMOOTH SCROLLING & NAVIGATION
// =============================================

// Get all navigation links
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const navbar = document.getElementById('navbar');

// Smooth scroll to section
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// =============================================
// SCROLL SPY - UPDATE ACTIVE NAV ON SCROLL
// =============================================

const observerOptions = {
    threshold: 0.3,
    rootMargin: '-100px 0px -66%'
};

const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// =============================================
// NAVBAR SCROLL EFFECT & PROGRESS BAR
// =============================================

let lastScroll = 0;

// Create scroll progress indicator
const progressBar = document.createElement('div');
progressBar.className = 'scroll-indicator';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow and class on scroll
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update progress bar
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (currentScroll / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
    
    lastScroll = currentScroll;
});

// =============================================
// PARALLAX EFFECTS
// =============================================

const heroSection = document.querySelector('.hero-section');
const decorationCircles = document.querySelectorAll('.decoration-circle');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for decoration circles only
    decorationCircles.forEach((circle, index) => {
        const speed = (index + 1) * 0.3;
        circle.style.transform = `translate(${scrolled * speed * 0.1}px, ${scrolled * speed * 0.15}px)`;
    });
});

// =============================================
// PRODUCT INTERACTIONS
// =============================================

const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const quickViewButtons = document.querySelectorAll('.quick-view-btn');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get product name
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        
        // Visual feedback
        const originalText = this.textContent;
        this.textContent = '✓ Added!';
        this.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        
        // Create ripple effect
        createRipple(e, this);
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 2000);
        
        // Show notification
        showNotification(`${productName} added to cart!`, 'success');
    });
});

quickViewButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        
        createRipple(e, this);
        showNotification(`Quick view for ${productName} - Coming Soon!`, 'info');
    });
});

// =============================================
// RIPPLE EFFECT
// =============================================

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// =============================================
// CONTACT FORM HANDLING
// =============================================

const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simulate form submission
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = '✓ Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        
        // Clear form
        this.reset();
        
        // Show notification
        showNotification(`Thank you, ${name}! We'll get back to you soon.`, 'success');
        
        // Reset button
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    }, 1500);
});

// =============================================
// ENHANCED NOTIFICATION SYSTEM
// =============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Add icon based on type
    const icons = {
        success: '✓',
        info: 'ℹ',
        warning: '⚠',
        error: '✕'
    };
    
    notification.innerHTML = `
        <span class="notification-icon">${icons[type] || icons.info}</span>
        <span class="notification-text">${message}</span>
    `;
    
    // Style the notification
    const colors = {
        success: 'linear-gradient(135deg, #4CAF50, #45a049)',
        info: 'linear-gradient(135deg, #D4AF37, #C9A443)',
        warning: 'linear-gradient(135deg, #FF9800, #F57C00)',
        error: 'linear-gradient(135deg, #F44336, #D32F2F)'
    };
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1.2rem 2.5rem;
        border-radius: 50px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        display: flex;
        align-items: center;
        gap: 1rem;
        backdrop-filter: blur(10px);
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 3000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px) scale(0.8);
            opacity: 0;
        }
        to {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
        to {
            transform: translateX(400px) scale(0.8);
            opacity: 0;
        }
    }
    
    .notification-icon {
        font-size: 1.5rem;
        animation: pulse 1s ease-in-out infinite;
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(style);

// =============================================
// SCROLL REVEAL ANIMATIONS
// =============================================

const revealElements = document.querySelectorAll('.product-card, .feature-item, .contact-item');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(element);
});

// =============================================
// FLOATING PARTICLES (Reduced for performance)
// =============================================

function createFloatingParticle() {
    const particle = document.createElement('div');
    const size = Math.random() * 5 + 2;
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, rgba(212, 175, 55, 0.6), transparent);
        border-radius: 50%;
        left: ${startX}px;
        bottom: -20px;
        pointer-events: none;
        z-index: 1;
        animation: floatUp ${duration}s linear ${delay}s infinite;
    `;
    
    document.body.appendChild(particle);
}

// Create particles (reduced for performance)
for (let i = 0; i < 5; i++) {
    createFloatingParticle();
}

const particleAnimation = document.createElement('style');
particleAnimation.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 0.6;
        }
        90% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleAnimation);

// =============================================
// WELCOME ANIMATION
// =============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease-in';
        document.body.style.opacity = '1';
    }, 100);
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Welcome to Chai Culture! ☕', 'success');
    }, 1000);
});

// =============================================
// SECTION ANIMATION ON SCROLL
// =============================================

const sectionTitles = document.querySelectorAll('.section-title');

const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'titleReveal 1s ease-out';
            titleObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

sectionTitles.forEach(title => {
    titleObserver.observe(title);
});

console.log('🍵 Chai Culture - Brew the Royal Tradition');
console.log('✨ Advanced animations and effects loaded successfully!');
