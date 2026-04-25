// ===== LOADER =====
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2500);
});

// ===== PARTICLES =====
const particlesContainer = document.getElementById('particles');
const particleCount = 30;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
}

// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX - 20 + 'px';
            cursorFollower.style.top = e.clientY - 20 + 'px';
        }, 100);
    });

    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
        cursorFollower.style.transform = 'scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });

    // Hover effects for cursor
    const hoverElements = document.querySelectorAll('a, button, .price-card, .service-card, .guide-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
            cursor.style.background = 'rgba(212, 175, 55, 0.2)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
            cursor.style.background = 'transparent';
        });
    });
}

// ===== MOBILE MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.padding = '12px 0';
        navbar.style.background = 'rgba(5, 5, 5, 0.98)';
        navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== CATEGORY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const priceCards = document.querySelectorAll('.price-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        priceCards.forEach((card, index) => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
                card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== PRICE RANGE FILTER =====
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');

priceRange.addEventListener('input', () => {
    const maxPrice = parseInt(priceRange.value);
    priceValue.textContent = maxPrice + ' PKR';
    
    // Update range track
    const percentage = ((maxPrice - 150) / (1000 - 150)) * 100;
    document.querySelector('.range-track').style.background = 
        `linear-gradient(to right, var(--gold) 0%, var(--gold) ${percentage}%, rgba(212, 175, 55, 0.2) ${percentage}%, rgba(212, 175, 55, 0.2) 100%)`;
    
    priceCards.forEach(card => {
        const cardPrice = parseInt(card.getAttribute('data-price'));
        if (cardPrice <= maxPrice) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
});

// Initialize range track
priceRange.dispatchEvent(new Event('input'));

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-number');
let countersStarted = false;

const startCounters = () => {
    counters.forEach(counter => {
        const target = parseInt(counter.parentElement.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    });
};

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
    
    // Start counters when stats are visible
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection && !countersStarted) {
        const statsTop = statsSection.getBoundingClientRect().top;
        if (statsTop < window.innerHeight) {
            startCounters();
            countersStarted = true;
        }
    }
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
    
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.2;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== BOOK NOW BUTTON POPUP =====
document.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.price-card');
        const serviceName = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        
        // Create popup
        const popup = document.createElement('div');
        popup.className = 'booking-popup';
        popup.innerHTML = `
            <div class="popup-content">
                <i class="fas fa-check-circle"></i>
                <h3>Booking Request Sent!</h3>
                <p>${serviceName} - ${price}</p>
                <p>We'll contact you shortly to confirm.</p>
                <button class="popup-close">OK</button>
            </div>
        `;
        
        // Add popup styles
        popup.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .popup-content {
                background: var(--card-bg);
                padding: 50px;
                border-radius: 24px;
                text-align: center;
                border: 1px solid rgba(212, 175, 55, 0.3);
                max-width: 400px;
                animation: scaleIn 0.3s ease;
            }
            .popup-content i {
                font-size: 4rem;
                color: #2ed573;
                margin-bottom: 20px;
            }
            .popup-content h3 {
                font-size: 1.5rem;
                margin-bottom: 10px;
            }
            .popup-content p {
                color: var(--text-muted);
                margin-bottom: 10px;
            }
            .popup-close {
                margin-top: 20px;
                padding: 12px 40px;
                background: var(--gold);
                color: var(--dark);
                border: none;
                border-radius: 50px;
                font-weight: 600;
                cursor: pointer;
                font-size: 1rem;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes scaleIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(popup);
        
        popup.querySelector('.popup-close').addEventListener('click', () => {
            popup.remove();
            style.remove();
        });
        
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.remove();
                style.remove();
            }
        });
    });
});

// ===== NAVBAR ACTIVE LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-links a[href="#' + sectionId + '"]')?.classList.add('active');
        } else {
            document.querySelector('.nav-links a[href="#' + sectionId + '"]')?.classList.remove('active');
        }
    });
});