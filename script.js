/* ========================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Author: CHINTHAPARTHI OMKAR REDDY
   ======================================== */

// ========== DOM ELEMENTS ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const navLinks = document.querySelectorAll('.nav-link');

// ========== SCROLL PROGRESS BAR ==========
window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    document.body.style.setProperty('--scroll-progress', scrolled + '%');
});

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    body::after {
        width: var(--scroll-progress, 0%) !important;
    }
`;
document.head.appendChild(styleSheet);

// ========== HAMBURGER MENU TOGGLE ==========
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ========== DARK MODE TOGGLE ==========
// Check for saved dark mode preference or default to false
const isDarkMode = localStorage.getItem('darkMode') === 'true';

// Set initial theme
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    updateThemeToggleIcon();
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isNowDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isNowDark);
    updateThemeToggleIcon();
});

function updateThemeToggleIcon() {
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ========== SCROLL ANIMATIONS ==========
// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger animation delays for skill cards
            if (entry.target.classList.contains('skill-card')) {
                const skillCards = document.querySelectorAll('.skill-card');
                let cardIndex = Array.from(skillCards).indexOf(entry.target);
                entry.target.style.animationDelay = `${cardIndex * 0.1}s`;
            }
            
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all project cards and skill cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.project-card, .skill-card, .contact-card');
    cards.forEach(card => {
        observer.observe(card);
    });
});

// ========== SMOOTH SCROLLING ==========
// Handle smooth scrolling for navigation links (fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== NAVIGATION ACTIVE STATE ==========
// Update active nav link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== CONTACT FORM HANDLING ==========
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;

    // Here you would typically send the data to a server
    // For now, we'll just show a success message
    console.log('Form submitted:', { name, email, message });

    // Show success message
    showFormMessage('Thank you! Your message has been sent successfully.', 'success');

    // Reset form
    contactForm.reset();
});

function showFormMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        border-radius: 8px;
        z-index: 2000;
        animation: slideDown 0.4s ease-out;
    `;

    document.body.appendChild(messageDiv);

    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideDown 0.4s ease-out reverse';
        setTimeout(() => messageDiv.remove(), 400);
    }, 3000);
}

// ========== SCROLL TO TOP ON REFRESH (Optional) ==========
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ========== KEYBOARD NAVIGATION ==========
// Allow closing mobile menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ========== PARALLAX EFFECT (Optional Enhancement) ==========
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const floatingShapes = document.querySelectorAll('.floating-shape');

    floatingShapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        shape.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
});

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ========== MOUSE TRACKING EFFECT ==========
document.addEventListener('mousemove', (e) => {
    const floatingShapes = document.querySelectorAll('.floating-shape');
    
    floatingShapes.forEach((shape) => {
        const x = (window.innerWidth - e.clientX * 50) / 100;
        const y = (window.innerHeight - e.clientY * 50) / 100;
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ========== ADD GLOW EFFECT ON BUTTON CLICK ==========
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== UTILITY: Add Active Navigation Link Style ==========
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ========== COPY EMAIL TO CLIPBOARD (Optional Feature) ==========
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showFormMessage('Email copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// ========== DYNAMIC PROJECT ADDITION (For Future Use) ==========
/**
 * Function to add a new project dynamically
 * Usage: addProject('Offensive', 'Project Name', 'Description', 'github-url', ['tag1', 'tag2'])
 */
function addProject(category, title, description, githubUrl, tags = []) {
    const gridSelector = category === 'Offensive' 
        ? '.projects-subsection:first-of-type .projects-grid'
        : '.projects-subsection:last-of-type .projects-grid';

    const grid = document.querySelector(gridSelector);

    if (!grid) {
        console.error(`Grid for ${category} projects not found`);
        return;
    }

    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';

    const tagHTML = tags.map(tag => `<span class="tag">${tag}</span>`).join('');

    projectCard.innerHTML = `
        <div class="project-header">
            <h4 class="project-title">${title}</h4>
            <span class="project-category">${category}</span>
        </div>
        <p class="project-description">${description}</p>
        <div class="project-tags">${tagHTML}</div>
        <div class="project-links">
            <a href="${githubUrl}" class="project-link" target="_blank">
                <i class="fab fa-github"></i> GitHub
            </a>
        </div>
    `;

    grid.appendChild(projectCard);
    observer.observe(projectCard);
}

// ========== DYNAMIC SKILL ADDITION (For Future Use) ==========
/**
 * Function to add a new skill dynamically
 * Usage: addSkill('Skill Name', 85)
 */
function addSkill(skillName, proficiency = 80) {
    const skillsGrid = document.querySelector('.skills-grid');

    if (!skillsGrid) {
        console.error('Skills grid not found');
        return;
    }

    const skillCard = document.createElement('div');
    skillCard.className = 'skill-card';

    const gradients = [
        'linear-gradient(90deg, #FF6B6B, #FF8E72)',
        'linear-gradient(90deg, #4ECDC4, #44A08D)',
        'linear-gradient(90deg, #95E1D3, #38ADA9)',
        'linear-gradient(90deg, #F8B500, #FF9F1C)',
        'linear-gradient(90deg, #E94B3C, #FF6B6B)',
        'linear-gradient(90deg, #264653, #2A9D8F)',
        'linear-gradient(90deg, #F7DC6F, #F8C471)',
        'linear-gradient(90deg, #6C63FF, #A78BFA)',
        'linear-gradient(90deg, #1F2937, #374151)'
    ];

    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

    skillCard.innerHTML = `
        <h4 class="skill-name">${skillName}</h4>
        <div class="skill-bar">
            <div class="skill-progress" style="width: ${proficiency}%; background: ${randomGradient};"></div>
        </div>
    `;

    skillsGrid.appendChild(skillCard);
    observer.observe(skillCard);
}

// ========== SMOOTH SCROLL BEHAVIOR FALLBACK ==========
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (!element) return;

    const startPosition = window.scrollY;
    const endPosition = element.offsetTop;
    const distance = endPosition - startPosition;
    const duration = 1000;
    let start = null;

    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const scrollPosition = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, scrollPosition);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// ========== ENHANCE CARD ANIMATIONS ON SCROLL ==========
const allCards = document.querySelectorAll('.skill-card, .project-card, .contact-card');
let animationDelay = 0;

allCards.forEach((card, index) => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${index * 0.1}s`;
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(card);
});

// ========== TEXT GLOW EFFECT ON HEADINGS ==========
document.querySelectorAll('.section-title, .hero-title').forEach(title => {
    title.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 10px rgba(108, 99, 255, 0.5))';
    });
    title.addEventListener('mouseleave', function() {
        this.style.filter = 'drop-shadow(0 0 0 rgba(108, 99, 255, 0))';
    });
});

// ========== INITIALIZATION ==========
console.log('Portfolio website loaded successfully!');
console.log('CHINTHAPARTHI OMKAR REDDY - Cybersecurity Professional');
console.log('For adding projects dynamically, use: addProject("Offensive", "Name", "Description", "github-url", ["tag1", "tag2"])');
console.log('For adding skills dynamically, use: addSkill("Skill Name", proficiency_percent)');
