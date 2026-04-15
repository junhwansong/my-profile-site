// ============================================
// Interactive Features & Animations
// ============================================

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// ============================================
// Smooth Scroll & Active Nav Link
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

// Update active nav link based on scroll position
const updateActiveNavLink = () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
};

// Smooth scroll on nav link click
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// Scroll-Triggered Fade-In Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
});

// Observe skill badges
document.querySelectorAll('.skill-badge').forEach((badge, index) => {
    badge.style.animationDelay = `${index * 0.05}s`;
    observer.observe(badge);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// ============================================
// Page Load Animation
// ============================================

window.addEventListener('load', () => {
    // Trigger hero section fade-in
    document.querySelectorAll('.fade-in').forEach(element => {
        element.style.opacity = '1';
    });
});

// ============================================
// Smooth Scroll Polyfill for Older Browsers
// ============================================

if (!CSS.supports('scroll-behavior', 'smooth')) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').slice(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'auto',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Disable transitions during resize (performance)
// ============================================

let resizeTimer;
window.addEventListener('resize', () => {
    document.documentElement.classList.add('resizing');
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        document.documentElement.classList.remove('resizing');
    }, 250);
});

// ============================================
// Contact Button Interactions
// ============================================

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', (e) => {
        // Allow default email behavior
    });
});

// ============================================
// Skill Badge Interactivity
// ============================================

document.querySelectorAll('.skill-badge').forEach(badge => {
    badge.addEventListener('mouseenter', function() {
        // Add any additional hover logic here if needed
    });

    badge.addEventListener('mouseleave', function() {
        // Add any additional hover end logic here if needed
    });
});

// ============================================
// Project Card Interactions
// ============================================

document.querySelectorAll('.project-card').forEach(card => {
    const links = card.querySelectorAll('a');
    links.forEach(link => {
        if (link.getAttribute('href') === '#') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                alert('프로젝트 링크를 설정해주세요.');
            });
        }
    });
});

console.log('🚀 Profile site loaded successfully!');
