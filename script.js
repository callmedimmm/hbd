// ========== AUTO THEME SWITCHING ON SCROLL ==========
let currentTheme = 'light';
let isTransitioning = false;
const body = document.body;

// Section theme observer
const themeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const section = entry.target;
            const sectionTheme = section.getAttribute('data-theme-section');
            const transitionType = section.getAttribute('data-transition');
            
            if (sectionTheme && sectionTheme !== currentTheme && !isTransitioning) {
                changeTheme(sectionTheme, transitionType);
            }
        }
    });
}, {
    threshold: [0.5],
    rootMargin: '-100px 0px -100px 0px'
});

// Observe all sections with theme data
document.querySelectorAll('[data-theme-section]').forEach(section => {
    themeObserver.observe(section);
});

// Theme change function with different transition effects
function changeTheme(newTheme, transitionType = 'fade') {
    if (isTransitioning) return;
    
    isTransitioning = true;
    currentTheme = newTheme;
    
    // Set transition type
    body.setAttribute('data-transition-active', transitionType);
    
    // Create theme particles
    createThemeParticles();
    
    // Trigger confetti on theme change
    createConfetti(30);
    animateConfetti();
    
    // Change theme after short delay
    setTimeout(() => {
        body.classList.remove('light-mode', 'dark-mode');
        body.classList.add(newTheme + '-mode');
        body.setAttribute('data-theme', newTheme);
    }, 200);
    
    // Remove transition indicator
    setTimeout(() => {
        body.removeAttribute('data-transition-active');
        isTransitioning = false;
    }, 1200);
    
    // Log theme change
    console.log(`🎨 Theme changed to: ${newTheme} with ${transitionType} effect`);
}

// Create particles during theme transition
function createThemeParticles() {
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'theme-particle';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = Math.random() * window.innerHeight + 'px';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1500);
        }, i * 50);
    }
}

// Smooth scroll untuk navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navigation scroll effect
const nav = document.querySelector('.nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards and service cards
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .service-card, .about-container');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========== CONFETTI ANIMATION ==========
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let animationId;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 8 + 4;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.color = this.getRandomColor();
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    getRandomColor() {
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
            '#98D8C8', '#FFD93D', '#6BCF7F', '#B4A7D6',
            '#FFB4B4', '#95E1D3'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        
        if (this.y > canvas.height) {
            return false;
        }
        return true;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function createConfetti(count = 150) {
    for (let i = 0; i < count; i++) {
        confettiParticles.push(new ConfettiParticle());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confettiParticles = confettiParticles.filter(particle => {
        particle.update();
        particle.draw();
        return particle.y < canvas.height;
    });

    if (confettiParticles.length > 0) {
        animationId = requestAnimationFrame(animateConfetti);
    }
}

// Confetti trigger
const confettiTrigger = document.getElementById('confetti-trigger');
if (confettiTrigger) {
    confettiTrigger.addEventListener('click', () => {
        createConfetti(200);
        if (!animationId) {
            animateConfetti();
        }
        
        confettiTrigger.style.transform = 'scale(0.95)';
        setTimeout(() => {
            confettiTrigger.style.transform = '';
        }, 100);
    });
}

// Auto confetti on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        createConfetti(100);
        animateConfetti();
    }, 1500);
});
// ========== SCATTERED POLAROID GALLERY ANIMATIONS ==========

// Intersection Observer untuk scattered polaroid photos
const scatteredPhotos = document.querySelectorAll('.polaroid-photo.scattered');

const scatteredObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            scatteredObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '250px 0px 250px 0px'
});

scatteredPhotos.forEach(photo => {
    scatteredObserver.observe(photo);
});

// ========== POLAROID LIGHTBOX FOR SCATTERED PHOTOS ==========

scatteredPhotos.forEach(photo => {
    const frame = photo.querySelector('.polaroid-frame');
    
    if (frame) {
        frame.addEventListener('click', function() {
            const img = this.querySelector('img').src;
            const caption = this.querySelector('.polaroid-caption').innerHTML;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'polaroid-lightbox active';
            lightbox.innerHTML = `
                <div class="lightbox-close-polaroid">&times;</div>
                <div class="polaroid-frame">
                    <img src="${img}" alt="Photo">
                    <div class="polaroid-caption">${caption}</div>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Confetti on photo click
            if (typeof createConfetti === 'function') {
                createConfetti(40);
                if (typeof animateConfetti === 'function') {
                    animateConfetti();
                }
            }
            
            // Close lightbox
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close-polaroid')) {
                    lightbox.classList.remove('active');
                    setTimeout(() => {
                        lightbox.remove();
                        document.body.style.overflow = '';
                    }, 300);
                }
            });
            
            // ESC key to close
            const escHandler = (e) => {
                if (e.key === 'Escape') {
                    lightbox.classList.remove('active');
                    setTimeout(() => {
                        lightbox.remove();
                        document.body.style.overflow = '';
                    }, 300);
                    document.removeEventListener('keydown', escHandler);
                }
            };
            document.addEventListener('keydown', escHandler);
        });
    }
});

// ========== 3D HOVER EFFECT FOR SCATTERED POLAROIDS ==========

scatteredPhotos.forEach(photo => {
    const frame = photo.querySelector('.polaroid-frame');
    
    if (frame) {
        frame.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            // Get original rotation from CSS variable
            const originalRotation = parseFloat(getComputedStyle(photo).getPropertyValue('--rotation')) || 0;
            
            this.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                rotate(${originalRotation + 5}deg)
                translateY(-15px)
                scale(1.05)
            `;
        });
        
        frame.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    }
});

// ========== STRING WIND EFFECT ==========

const mainString = document.querySelector('.hanging-string-main');

if (mainString) {
    let windStrength = 0;
    
    setInterval(() => {
        windStrength = Math.random() * 5 - 2.5;
        mainString.style.transform = `translateY(${windStrength}px) scaleY(${1 + windStrength * 0.01})`;
    }, 3000);
}

// ========== WISHES CARDS HOVER EFFECT (ORIGINAL) ==========

const wishCards = document.querySelectorAll('.wish-card');

wishCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
    
    // Click for floating hearts
    card.addEventListener('click', function(e) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                if (typeof createFloatingHeart === 'function') {
                    createFloatingHeart(
                        e.clientX + (Math.random() - 0.5) * 50,
                        e.clientY + (Math.random() - 0.5) * 50
                    );
                }
            }, i * 100);
        }
    });
});

// Floating hearts function (if not defined)
if (typeof createFloatingHeart !== 'function') {
    window.createFloatingHeart = function(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9998';
        heart.style.animation = 'floatUpHeart 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    };
}

// ========== RANDOM PHOTO POSITION ON RESIZE (Desktop only) ==========

function adjustPhotosOnResize() {
    if (window.innerWidth > 768) {
        scatteredPhotos.forEach((photo, index) => {
            // Don't change positions, keep original CSS variables
            // This is just for handling resize
        });
    }
}

window.addEventListener('resize', adjustPhotosOnResize);

console.log('📸 Scattered Polaroid Gallery Loaded!');
console.log('💡 4 photos with random placement and hanging string!');
console.log('❤️ Click wish cards for floating hearts!');

// ========== MEMORY TIMELINE ANIMATIONS ==========

const memoryItems = document.querySelectorAll('.memory-item');

const memoryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate date circle
            const dateCircle = entry.target.querySelector('.date-circle');
            if (dateCircle) {
                setTimeout(() => {
                    dateCircle.style.transform = 'scale(1.1) rotate(360deg)';
                    setTimeout(() => {
                        dateCircle.style.transform = '';
                    }, 600);
                }, 300);
            }
            
            memoryObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
});

memoryItems.forEach(item => {
    memoryObserver.observe(item);
});

// Click memory card for floating hearts
memoryItems.forEach(item => {
    const card = item.querySelector('.memory-card');
    if (card) {
        card.addEventListener('click', function(e) {
            // Create floating hearts
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    createFloatingHeart(
                        e.clientX + (Math.random() - 0.5) * 100,
                        e.clientY + (Math.random() - 0.5) * 100
                    );
                }, i * 100);
            }
        });
    }
});

// Floating hearts function (if not already defined)
if (typeof createFloatingHeart !== 'function') {
    window.createFloatingHeart = function(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9998';
        heart.style.animation = 'floatUpHeart 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    };
}

// ========== HANGING STRINGS WIND EFFECT ==========

const strings = document.querySelectorAll('.string');
let windEffect = null;

function createWindEffect() {
    windEffect = setInterval(() => {
        strings.forEach((string, index) => {
            const randomDelay = Math.random() * 2;
            const randomDuration = 3 + Math.random() * 3;
            
            string.style.animationDuration = randomDuration + 's';
            string.style.animationDelay = randomDelay + 's';
        });
    }, 8000);
}

// Start wind effect
createWindEffect();

// ========== POLAROID HOVER 3D EFFECT ==========

const polaroidPhotos = document.querySelectorAll('.polaroid-photo');
polaroidPhotos.forEach(photo => {
    const frame = photo.querySelector('.polaroid-frame');
    
    frame.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `
            perspective(1000px) 
            rotateX(${rotateX}deg) 
            rotateY(${rotateY}deg) 
            translateY(-10px)
        `;
    });
    
    frame.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ========== TIMELINE PROGRESS ANIMATION ==========

const timelineLine = document.querySelector('.timeline-line');

if (timelineLine) {
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const scrollPercentage = (window.scrollY / document.documentElement.scrollHeight) * 100;
                const lineHeight = Math.min(scrollPercentage * 5, 100);
                
                timelineLine.style.clipPath = `inset(0 0 ${100 - lineHeight}% 0)`;
            }
        });
    }, { threshold: 0.1 });
    
    timelineObserver.observe(timelineLine);
}

// Update on scroll
window.addEventListener('scroll', () => {
    if (timelineLine) {
        const timelineSection = document.querySelector('.memories-section');
        if (timelineSection) {
            const rect = timelineSection.getBoundingClientRect();
            const scrollPercentage = Math.max(0, Math.min(100, 
                ((window.innerHeight - rect.top) / (rect.height + window.innerHeight)) * 100
            ));
            
            timelineLine.style.clipPath = `inset(0 0 ${100 - scrollPercentage}% 0)`;
        }
    }
});

console.log('📸 Polaroid Gallery & Memory Timeline Loaded!');
console.log('💡 Click photos to open lightbox!');
console.log('💝 Click memory cards for floating hearts!');

// ========== CAKE BUTTON ANIMATION ==========
const cakeBtn = document.getElementById('cake-animation');
console.log("CakeBtn:", cakeBtn);


if (cakeBtn) {
    cakeBtn.addEventListener('click', () => {
        createConfetti(500);
        animateConfetti();
        
        cakeBtn.style.transform = 'scale(0.9)';
        cakeBtn.innerHTML = '🎉 Wishes Granted! ✨';
        
        setTimeout(() => {
            cakeBtn.style.transform = '';
        }, 200);
        
        blowCandles();
        
        setTimeout(() => {
            cakeBtn.innerHTML = '🎂 Blow the Candles! 🕯️';
        }, 3000);
    });
}

function blowCandles() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createSmoke();
        }, i * 100);
    }
}

function createSmoke() {
    const smoke = document.createElement('div');
    smoke.innerHTML = '💨';
    smoke.style.position = 'fixed';
    smoke.style.left = Math.random() * window.innerWidth + 'px';
    smoke.style.bottom = '20%';
    smoke.style.fontSize = '2rem';
    smoke.style.pointerEvents = 'none';
    smoke.style.zIndex = '9998';
    smoke.style.opacity = '0.7';
    smoke.style.animation = 'smokeRise 3s ease-out forwards';
    
    document.body.appendChild(smoke);
    
    setTimeout(() => {
        smoke.remove();
    }, 3000);
}

const smokeStyle = document.createElement('style');
smokeStyle.textContent = `
    @keyframes smokeRise {
        0% {
            opacity: 0.7;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-200px) scale(2);
        }
    }
`;
document.head.appendChild(smokeStyle);

// ========== PHOTO LIGHTBOX EFFECT ==========

const photoItems = document.querySelectorAll('.photo-item');
photoItems.forEach(item => {
    const photoFrame = item.querySelector('.photo-frame');
    
    photoFrame.addEventListener('click', function() {
        const img = this.querySelector('img');
        const imgSrc = img.src;
        const caption = this.querySelector('.photo-caption');
        
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${imgSrc}" alt="Photo">
                <div class="lightbox-caption">
                    ${caption ? caption.innerHTML : ''}
                </div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                lightbox.style.opacity = '0';
                setTimeout(() => {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }, 300);
            }
        });
        
        createConfetti(50);
        animateConfetti();
    });
});

const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = `
    .lightbox {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
        padding: 2rem;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
        animation: zoomIn 0.3s ease;
    }
    
    .lightbox-content img {
        max-width: 100%;
        max-height: 80vh;
        border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    }
    
    .lightbox-close {
        position: absolute;
        top: -50px;
        right: 0;
        font-size: 3rem;
        color: white;
        cursor: pointer;
        transition: transform 0.3s ease;
    }
    
    .lightbox-close:hover {
        transform: rotate(90deg) scale(1.2);
    }
    
    .lightbox-caption {
        color: white;
        text-align: center;
        margin-top: 1.5rem;
        font-size: 1.25rem;
    }
    
    .lightbox-caption h3 {
        font-family: 'Playfair Display', serif;
        font-size: 2rem;
        margin-bottom: 0.5rem;
    }
`;
document.head.appendChild(lightboxStyle);

// ========== SOCIAL SHARING FUNCTIONS ==========
function shareOnSocial(platform) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('🎂 Happy Birthday! Come celebrate with us! 🎉');
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${text}%20${url}`;
            break;
        case 'instagram':
            alert('Copy this link to share on Instagram: ' + window.location.href);
            navigator.clipboard.writeText(window.location.href);
            return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    createConfetti(100);
    animateConfetti();
}

window.shareOnSocial = shareOnSocial;

// ========== SCROLL PROGRESS INDICATOR ==========
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

const progressStyle = document.createElement('style');
progressStyle.textContent = `
    .scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--color-accent) 0%, var(--color-accent-soft) 100%);
        z-index: 10001;
        transition: width 0.1s ease;
    }
`;
document.head.appendChild(progressStyle);

// ========== PARALLAX EFFECT FOR PHOTOS ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    photoItems.forEach((item, index) => {
        const speed = 0.5 + (index % 3) * 0.2;
        const yPos = -(scrolled * speed);
        
        if (item.classList.contains('visible')) {
            const img = item.querySelector('img');
            if (img) {
                img.style.transform = `translateY(${yPos * 0.1}px) scale(1.1)`;
            }
        }
    });
});

// ========== AUTO SCROLL TO GALLERY ON HERO CTA CLICK ==========
const heroCta = document.querySelector('.hero-cta');
if (heroCta) {
    heroCta.addEventListener('click', (e) => {
        e.preventDefault();
        
        createConfetti(150);
        animateConfetti();
        
        const gallery = document.getElementById('gallery');
        if (gallery) {
            const offset = 80;
            const targetPosition = gallery.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// ========== FLOATING HEARTS ON CLICK ==========
document.addEventListener('click', (e) => {
    if (e.target.closest('.wish-card') || e.target.closest('.memory-card')) {
        createFloatingHeart(e.clientX, e.clientY);
    }
});

function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '2rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9998';
    heart.style.animation = 'floatUpHeart 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

const heartStyle = document.createElement('style');
heartStyle.textContent = `
    @keyframes floatUpHeart {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(1.5);
        }
    }
`;
document.head.appendChild(heartStyle);

// ========== THEME CHANGE CELEBRATION ==========
let themeChangeCount = 0;

// Count theme changes for easter egg
window.addEventListener('scroll', () => {
    const currentSectionTheme = body.getAttribute('data-theme');
    if (currentSectionTheme !== body.dataset.lastTheme) {
        themeChangeCount++;
        body.dataset.lastTheme = currentSectionTheme;
        
        // Easter egg: after 5 theme changes
        if (themeChangeCount === 5) {
            console.log('🎉 You discovered the theme master easter egg!');
            createConfetti(300);
            animateConfetti();
        }
    }
});

console.log('🎂 Birthday Website Loaded! Scroll to see magic theme changes! ✨');
console.log('💡 Tip: Watch the background smoothly transition between light and dark as you scroll!');

// ========== HEART PARTICLES ANIMATION ==========

var heartSettings = {
    particles: {
        length: 500,
        duration: 2,
        velocity: 100,
        effect: -0.75,
        size: 30,
    },
};

// Polyfill for requestAnimationFrame
(function(){var b=0;var c=["ms","moz","webkit","o"];for(var a=0;a<c.length&&!window.requestAnimationFrame;++a){window.requestAnimationFrame=window[c[a]+"RequestAnimationFrame"];window.cancelAnimationFrame=window[c[a]+"CancelAnimationFrame"]||window[c[a]+"CancelRequestAnimationFrame"]}if(!window.requestAnimationFrame){window.requestAnimationFrame=function(h,e){var d=new Date().getTime();var f=Math.max(0,16-(d-b));var g=window.setTimeout(function(){h(d+f)},f);b=d+f;return g}}if(!window.cancelAnimationFrame){window.cancelAnimationFrame=function(d){clearTimeout(d)}}}());

var Point = (function() {
    function Point(x, y) {
        this.x = (typeof x !== 'undefined') ? x : 0;
        this.y = (typeof y !== 'undefined') ? y : 0;
    }
    Point.prototype.clone = function() {
        return new Point(this.x, this.y);
    };
    Point.prototype.length = function(length) {
        if (typeof length == 'undefined')
            return Math.sqrt(this.x * this.x + this.y * this.y);
        this.normalize();
        this.x *= length;
        this.y *= length;
        return this;
    };
    Point.prototype.normalize = function() {
        var length = this.length();
        this.x /= length;
        this.y /= length;
        return this;
    };
    return Point;
})();

var Particle = (function() {
    function Particle() {
        this.position = new Point();
        this.velocity = new Point();
        this.acceleration = new Point();
        this.age = 0;
    }
    Particle.prototype.initialize = function(x, y, dx, dy) {
        this.position.x = x;
        this.position.y = y;
        this.velocity.x = dx;
        this.velocity.y = dy;
        this.acceleration.x = dx * heartSettings.particles.effect;
        this.acceleration.y = dy * heartSettings.particles.effect;
        this.age = 0;
    };
    Particle.prototype.update = function(deltaTime) {
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;
        this.velocity.x += this.acceleration.x * deltaTime;
        this.velocity.y += this.acceleration.y * deltaTime;
        this.age += deltaTime;
    };
    Particle.prototype.draw = function(context, image) {
        function ease(t) {
            return (--t) * t * t + 1;
        }
        var size = image.width * ease(this.age / heartSettings.particles.duration);
        context.globalAlpha = 1 - this.age / heartSettings.particles.duration;
        context.drawImage(image, this.position.x - size / 2, this.position.y - size / 2, size, size);
    };
    return Particle;
})();

var ParticlePool = (function() {
    var particles, firstActive = 0, firstFree = 0, duration = heartSettings.particles.duration;

    function ParticlePool(length) {
        particles = new Array(length);
        for (var i = 0; i < particles.length; i++)
            particles[i] = new Particle();
    }
    ParticlePool.prototype.add = function(x, y, dx, dy) {
        particles[firstFree].initialize(x, y, dx, dy);
        firstFree++;
        if (firstFree == particles.length) firstFree = 0;
        if (firstActive == firstFree) firstActive++;
        if (firstActive == particles.length) firstActive = 0;
    };
    ParticlePool.prototype.update = function(deltaTime) {
        var i;
        if (firstActive < firstFree) {
            for (i = firstActive; i < firstFree; i++)
                particles[i].update(deltaTime);
        }
        if (firstFree < firstActive) {
            for (i = firstActive; i < particles.length; i++)
                particles[i].update(deltaTime);
            for (i = 0; i < firstFree; i++)
                particles[i].update(deltaTime);
        }
        while (particles[firstActive].age >= duration && firstActive != firstFree) {
            firstActive++;
            if (firstActive == particles.length) firstActive = 0;
        }
    };
    ParticlePool.prototype.draw = function(context, image) {
        var i;
        if (firstActive < firstFree) {
            for (i = firstActive; i < firstFree; i++)
                particles[i].draw(context, image);
        }
        if (firstFree < firstActive) {
            for (i = firstActive; i < particles.length; i++)
                particles[i].draw(context, image);
            for (i = 0; i < firstFree; i++)
                particles[i].draw(context, image);
        }
    };
    return ParticlePool;
})();
var settings = {
    particles: {
        length: 500, // Number of particles
        duration: 2, // Particle duration in seconds
        velocity: 100, // Particle velocity in pixels per second
        effect: -0.75, // Particle effect (0 = no effect, -1 = reverse, 1 = normal)
        size: 30, // Particle size in pixels
    },
};

// Polyfill requestAnimationFrame
(function(){var b=0;var c=["ms","moz","webkit","o"];for(var a=0;a<c.length&&!window.requestAnimationFrame;++a){window.requestAnimationFrame=window[c[a]+"RequestAnimationFrame"];window.cancelAnimationFrame=window[c[a]+"CancelAnimationFrame"]||window[c[a]+"CancelRequestAnimationFrame"]}if(!window.requestAnimationFrame){window.requestAnimationFrame=function(h,e){var d=new Date().getTime();var f=Math.max(0,16-(d-b));var g=window.setTimeout(function(){h(d+f)},f);b=d+f;return g}}if(!window.cancelAnimationFrame){window.cancelAnimationFrame=function(d){clearTimeout(d)}}}());

// Point class
var Point = (function() {
    function Point(x, y) {
        this.x = (typeof x !== 'undefined') ? x : 0;
        this.y = (typeof y !== 'undefined') ? y : 0;
    }
    Point.prototype.clone = function() { return new Point(this.x, this.y); };
    Point.prototype.length = function(length) {
        if (typeof length == 'undefined')
            return Math.sqrt(this.x * this.x + this.y * this.y);
        this.normalize();
        this.x *= length;
        this.y *= length;
        return this;
    };
    Point.prototype.normalize = function() {
        var length = this.length();
        this.x /= length;
        this.y /= length;
        return this;
    };
    return Point;
})();

// Particle class
var Particle = (function() {
    function Particle() {
        this.position = new Point();
        this.velocity = new Point();
        this.acceleration = new Point();
        this.age = 0;
    }
    Particle.prototype.initialize = function(x, y, dx, dy) {
        this.position.x = x;
        this.position.y = y;
        this.velocity.x = dx;
        this.velocity.y = dy;
        this.acceleration.x = dx * settings.particles.effect;
        this.acceleration.y = dy * settings.particles.effect;
        this.age = 0;
    };
    Particle.prototype.update = function(deltaTime) {
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;
        this.velocity.x += this.acceleration.x * deltaTime;
        this.velocity.y += this.acceleration.y * deltaTime;
        this.age += deltaTime;
    };
    Particle.prototype.draw = function(context, image) {
        function ease(t) { return (--t) * t * t + 1; }
        var size = image.width * ease(this.age / settings.particles.duration);
        context.globalAlpha = 1 - this.age / settings.particles.duration;
        context.drawImage(image, this.position.x - size / 2, this.position.y - size / 2, size, size);
    };
    return Particle;
})();

// Particle pool
var ParticlePool = (function() {
    var particles, firstActive = 0, firstFree = 0, duration = settings.particles.duration;
    function ParticlePool(length) {
        particles = new Array(length);
        for (var i = 0; i < particles.length; i++) particles[i] = new Particle();
    }
    ParticlePool.prototype.add = function(x, y, dx, dy) {
        particles[firstFree].initialize(x, y, dx, dy);
        firstFree++;
        if (firstFree == particles.length) firstFree = 0;
        if (firstActive == firstFree) firstActive++;
        if (firstActive == particles.length) firstActive = 0;
    };
    ParticlePool.prototype.update = function(deltaTime) {
        var i;
        if (firstActive < firstFree) {
            for (i = firstActive; i < firstFree; i++) particles[i].update(deltaTime);
        }
        if (firstFree < firstActive) {
            for (i = firstActive; i < particles.length; i++) particles[i].update(deltaTime);
            for (i = 0; i < firstFree; i++) particles[i].update(deltaTime);
        }
        while (particles[firstActive].age >= duration && firstActive != firstFree) {
            firstActive++;
            if (firstActive == particles.length) firstActive = 0;
        }
    };
    ParticlePool.prototype.draw = function(context, image) {
        var i;
        if (firstActive < firstFree) {
            for (i = firstActive; i < firstFree; i++) particles[i].draw(context, image);
        }
        if (firstFree < firstActive) {
            for (i = firstActive; i < particles.length; i++) particles[i].draw(context, image);
            for (i = 0; i < firstFree; i++) particles[i].draw(context, image);
        }
    };
    return ParticlePool;
})();

// ========== WISHES/SERVICES SECTION ANIMATIONS ==========

// Intersection Observer untuk service cards
const serviceCards = document.querySelectorAll('.service-card');

const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            serviceObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
});

serviceCards.forEach(card => {
    serviceObserver.observe(card);
});

// Click service cards untuk floating hearts
serviceCards.forEach(card => {
    card.addEventListener('click', function(e) {
        // Create floating hearts
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createFloatingHeart(
                    e.clientX + (Math.random() - 0.5) * 80,
                    e.clientY + (Math.random() - 0.5) * 80
                );
            }, i * 100);
        }
    });
});

// Floating heart function (if not defined)
if (typeof createFloatingHeart !== 'function') {
    window.createFloatingHeart = function(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9998';
        heart.style.animation = 'floatUpHeart 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    };
}

console.log('💝 Wishes Section Loaded!');
console.log('💡 Click cards for floating hearts!');

// ========== MUSIC PLAYER ==========

const musicPlayer = document.getElementById('music-player');
const musicToggle = document.getElementById('music-toggle');
const audio = document.getElementById('birthday-audio');
const progressFill = document.getElementById('progress-fill');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeBtn = document.getElementById('volume-btn');
const volumeSlider = document.getElementById('volume-slider');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const volumeIcon = document.querySelector('.volume-icon');
const muteIcon = document.querySelector('.mute-icon');

let isPlaying = false;
let isMuted = false;
let audioLoaded = false;

// Set initial volume
audio.volume = 0.7;

// Debug function
function logAudioDebug(message) {
    console.log('🎵 Music Player:', message);
}

// Check if audio can be loaded
audio.addEventListener('loadeddata', () => {
    audioLoaded = true;
    logAudioDebug('Audio loaded successfully! ✅');
    logAudioDebug('Duration: ' + audio.duration + ' seconds');
    logAudioDebug('Source: ' + audio.currentSrc);
});

// Handle audio errors
audio.addEventListener('error', (e) => {
    audioLoaded = false;
    logAudioDebug('❌ Audio Error!');
    logAudioDebug('Error code: ' + audio.error.code);
    logAudioDebug('Error message: ' + audio.error.message);
    
    // Show error alert
    const errorDiv = document.getElementById('audio-error');
    if (errorDiv) {
        errorDiv.style.display = 'block';
    }
    
    // Update music player UI to show error
    const musicTitle = document.querySelector('.music-title');
    if (musicTitle) {
        musicTitle.textContent = '⚠️ Audio File Not Found';
        musicTitle.style.color = '#FF6B6B';
    }
});

// Check if source exists
audio.addEventListener('loadstart', () => {
    logAudioDebug('Attempting to load: ' + audio.currentSrc);
});

// Format time helper
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Play/Pause toggle
musicToggle.addEventListener('click', () => {
    if (!audioLoaded) {
        logAudioDebug('Audio not loaded yet, trying again...');
        audio.load(); // Try to reload
        
        setTimeout(() => {
            if (!audioLoaded) {
                alert('⚠️ Audio file tidak ditemukan!\n\nPastikan file "birthday-song.mp3" ada di folder yang sama dengan index.html\n\nBaca CARA-UPLOAD-LAGU.md untuk panduan lengkap.');
            }
        }, 1000);
        return;
    }
    
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        musicToggle.classList.remove('playing');
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        logAudioDebug('Paused');
    } else {
        audio.play().then(() => {
            isPlaying = true;
            musicToggle.classList.add('playing');
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            logAudioDebug('Playing! 🎵');
            
            // Confetti celebration on first play
            createConfetti(50);
            animateConfetti();
        }).catch(err => {
            logAudioDebug('Play failed: ' + err.message);
            alert('❌ Tidak bisa play audio!\n\n' + err.message);
        });
    }
});

// Update progress bar
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = progress + '%';
        currentTimeEl.textContent = formatTime(audio.currentTime);
    }
});

// Set duration when loaded
audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
    logAudioDebug('Metadata loaded - Duration: ' + formatTime(audio.duration));
});

// Click on progress bar to seek
document.querySelector('.progress-bar').addEventListener('click', (e) => {
    if (!audioLoaded || !audio.duration) return;
    
    const progressBar = e.currentTarget;
    const clickX = e.offsetX;
    const width = progressBar.offsetWidth;
    const duration = audio.duration;
    
    audio.currentTime = (clickX / width) * duration;
    logAudioDebug('Seeked to: ' + formatTime(audio.currentTime));
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    audio.volume = volume;
    
    if (volume === 0) {
        volumeIcon.style.display = 'none';
        muteIcon.style.display = 'block';
        isMuted = true;
    } else {
        volumeIcon.style.display = 'block';
        muteIcon.style.display = 'none';
        isMuted = false;
    }
});

// Mute/Unmute button
volumeBtn.addEventListener('click', () => {
    if (isMuted) {
        audio.volume = 0.7;
        volumeSlider.value = 70;
        volumeIcon.style.display = 'block';
        muteIcon.style.display = 'none';
        isMuted = false;
    } else {
        audio.volume = 0;
        volumeSlider.value = 0;
        volumeIcon.style.display = 'none';
        muteIcon.style.display = 'block';
        isMuted = true;
    }
});

// Music note animation on beat
let noteInterval;

function createMusicNote() {
    const note = document.createElement('div');
    note.className = 'music-note';
    note.innerHTML = '🎵';
    note.style.left = (musicPlayer.offsetLeft + Math.random() * 60) + 'px';
    note.style.bottom = (window.innerHeight - musicPlayer.offsetTop + 20) + 'px';
    
    document.body.appendChild(note);
    
    setTimeout(() => {
        note.remove();
    }, 3000);
}

audio.addEventListener('play', () => {
    noteInterval = setInterval(() => {
        if (isPlaying) {
            createMusicNote();
        }
    }, 2000);
});

audio.addEventListener('pause', () => {
    clearInterval(noteInterval);
});

// Auto-play attempt (with user interaction fallback)
window.addEventListener('load', () => {
    logAudioDebug('Page loaded, checking audio...');
    
    // Try to load audio
    audio.load();
    
    // Try to autoplay after a delay
    setTimeout(() => {
        if (audioLoaded) {
            audio.play().then(() => {
                isPlaying = true;
                musicToggle.classList.add('playing');
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
                logAudioDebug('Auto-playing! 🎵');
            }).catch(() => {
                logAudioDebug('Auto-play blocked by browser. Click play button!');
            });
        } else {
            logAudioDebug('⚠️ Audio file not loaded. Check console for details.');
            logAudioDebug('📁 Expected file: birthday-song.mp3 in same folder as index.html');
        }
    }, 2000);
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        musicToggle.click();
    }
    
    if (e.code === 'ArrowUp') {
        e.preventDefault();
        const newVolume = Math.min(100, parseInt(volumeSlider.value) + 10);
        volumeSlider.value = newVolume;
        audio.volume = newVolume / 100;
    }
    
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        const newVolume = Math.max(0, parseInt(volumeSlider.value) - 10);
        volumeSlider.value = newVolume;
        audio.volume = newVolume / 100;
    }
    
    // Debug toggle with 'D' key
    if (e.code === 'KeyD' && e.shiftKey) {
        showAudioDebug();
    }
});

// Visual feedback on volume change
volumeSlider.addEventListener('input', () => {
    musicPlayer.style.transform = 'scale(1.02)';
    setTimeout(() => {
        musicPlayer.style.transform = '';
    }, 100);
});

// Audio Debug Info (press Shift+D)
function showAudioDebug() {
    const debugDiv = document.createElement('div');
    debugDiv.className = 'audio-debug show';
    debugDiv.innerHTML = `
        <strong>🎵 Audio Debug Info:</strong><br>
        Loaded: ${audioLoaded ? '✅ YES' : '❌ NO'}<br>
        Source: ${audio.currentSrc || 'None'}<br>
        Duration: ${formatTime(audio.duration) || 'Unknown'}<br>
        Current: ${formatTime(audio.currentTime)}<br>
        Volume: ${Math.round(audio.volume * 100)}%<br>
        Error: ${audio.error ? audio.error.message : 'None'}<br>
        <br>
        <small>Press Shift+D to close</small>
    `;
    
    // Remove existing debug
    const existing = document.querySelector('.audio-debug');
    if (existing) {
        existing.remove();
    } else {
        document.body.appendChild(debugDiv);
    }
}

console.log('🎵 Music Player Loaded!');
console.log('💡 Controls: Click play button, Space to play/pause, Arrow keys for volume');
console.log('🔧 Debug: Press Shift+D to show audio debug info');
console.log('📁 Make sure "birthday-song.mp3" is in the same folder as index.html!');


// Main function
(function(canvas) {
    var context = canvas.getContext('2d'),
        particles = new ParticlePool(settings.particles.length),
        particleRate = settings.particles.length / settings.particles.duration,
        time;

    function pointOnHeart(t) {
        return new Point(
            160 * Math.pow(Math.sin(t), 3),
            130 * Math.cos(t) - 50 * Math.cos(2*t) - 20 * Math.cos(3*t) - 10 * Math.cos(4*t) + 25
        );
    }

    var image = (function() {
        var canvas  = document.createElement('canvas'),
            context = canvas.getContext('2d');
        canvas.width  = settings.particles.size;
        canvas.height = settings.particles.size;

        function to(t) {
            var point = pointOnHeart(t);
            point.x = settings.particles.size / 2 + point.x * settings.particles.size / 350;
            point.y = settings.particles.size / 2 - point.y * settings.particles.size / 350;
            return point;
        }

        context.beginPath();
        var t = -Math.PI;
        var point = to(t);
        context.moveTo(point.x, point.y);

        while(t < Math.PI) {
            t += 0.01;
            point = to(t);
            context.lineTo(point.x, point.y);
        }

        context.closePath();
        context.fillStyle = '#ea80b0';
        context.fill();
        var image = new Image();
        image.src = canvas.toDataURL();
        return image;
    })();

    function render() {
        requestAnimationFrame(render);
        var newTime = new Date().getTime() / 1000,
            deltaTime = newTime - (time || newTime);
        time = newTime;
        context.clearRect(0, 0, canvas.width, canvas.height);

        var amount = particleRate * deltaTime;
        for(var i = 0; i < amount; i++) {
            var pos = pointOnHeart(Math.PI - 2 * Math.PI * Math.random());
            var dir = pos.clone().length(settings.particles.velocity);
            particles.add(canvas.width/2 + pos.x, canvas.height/2 - pos.y, dir.x, -dir.y);
        }

        particles.update(deltaTime);
        particles.draw(context, image);
    }

    function onResize() {
        canvas.width  = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
    }

    window.onresize = onResize;
    setTimeout(function(){ onResize(); render(); }, 10);
})

const pinkboard = document.getElementById('pinkboard');

if (pinkboard) {
    (function(canvas) {
        var context = canvas.getContext('2d'),
            particles = new ParticlePool(settings.particles.length),
            particleRate = settings.particles.length / settings.particles.duration,
            time;

        // seluruh kode heart particle tetap di sini

        function onResize() {
            canvas.width  = canvas.clientWidth;
            canvas.height = canvas.clientHeight;
        }

        window.addEventListener("resize", onResize);
        setTimeout(function(){ onResize(); render(); }, 10);

    })(pinkboard);
}

