// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initThemeToggle();
    initSmoothScrolling();
    initScrollAnimations();
    initSkillBars();
    initProjectCards();
    initContactForm();
    initMobileMenu();
    initParallaxEffects();
    initTypingEffect();
    initScrollProgress();
    initResumeDownload();
    init3DEffects();
    initPageLoadAnimations();
    initScrollFlowAnimations();
});

// Configure your Formspree endpoint (replace with your actual form ID)
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeolnqnb';

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add theme transition effect
        body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            body.style.transition = '';
        }, 300);
    });
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-toggle i');
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active navigation link
                updateActiveNavLink(targetId);
            }
        });
    });
}

function updateActiveNavLink(activeId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === activeId) {
            link.classList.add('active');
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Special animations for different elements
                if (entry.target.classList.contains('skill-progress')) {
                    animateSkillBar(entry.target);
                }
                
                if (entry.target.classList.contains('stat-item')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.scroll-animate, .skill-progress, .stat-item');
    animatedElements.forEach(el => observer.observe(el));
}

// Skill Bars Animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = '0%';
    });
}

function animateSkillBar(skillBar) {
    const width = skillBar.getAttribute('data-width');
    skillBar.style.width = width + '%';
}

// Counter Animation for Stats
function animateCounter(statItem) {
    const numberElement = statItem.querySelector('.stat-number');
    const targetNumber = parseInt(numberElement.textContent);
    const duration = 2000; // 2 seconds
    const increment = targetNumber / (duration / 16); // 60fps
    let currentNumber = 0;
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
        }
        
        if (numberElement.textContent.includes('+')) {
            numberElement.textContent = Math.floor(currentNumber) + '+';
        } else if (numberElement.textContent.includes('%')) {
            numberElement.textContent = Math.floor(currentNumber) + '%';
        } else {
            numberElement.textContent = Math.floor(currentNumber);
        }
    }, 16);
}

// Project Cards Interaction
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click functionality for project details
        card.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            showProjectModal(projectId);
        });
    });
}

function showProjectModal(projectId) {
    // Create and show project modal
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Project ${projectId}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>This is a detailed view of Project ${projectId}. You can add more content here including images, descriptions, and links.</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => removeModal(modal));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) removeModal(modal);
    });
    
    // Add modal styles
    addModalStyles();
}

function removeModal(modal) {
    modal.style.opacity = '0';
    setTimeout(() => {
        document.body.removeChild(modal);
    }, 300);
}

function addModalStyles() {
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .project-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                opacity: 1;
                transition: opacity 0.3s ease;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 2rem;
            }
            .modal-content {
                background: var(--bg-primary);
                border-radius: 20px;
                max-width: 600px;
                width: 100%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: var(--shadow-heavy);
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 2rem 2rem 1rem;
                border-bottom: 1px solid var(--border-color);
            }
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--text-secondary);
                transition: color 0.3s ease;
            }
            .modal-close:hover {
                color: var(--primary-color);
            }
            .modal-body {
                padding: 2rem;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Send to Formspree
            showNotification('Sending message...', 'info');
            
            // Include a subject fallback recognizable by Formspree dashboards
            formData.append('_subject', subject || 'New contact form submission');
            
            fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(async (response) => {
                if (response.ok) {
                    showNotification('Message sent successfully!', 'success');
                    contactForm.reset();
                    
                    // Reset form labels
                    const labels = contactForm.querySelectorAll('label');
                    labels.forEach(label => {
                        label.style.top = '1rem';
                        label.style.fontSize = '1rem';
                        label.style.color = 'var(--text-secondary)';
                    });
                    return;
                }
                let errorMessage = 'Failed to send. Please try again later.';
                try {
                    const data = await response.json();
                    if (data && data.errors && data.errors.length) {
                        errorMessage = data.errors.map(e => e.message).join(', ');
                    }
                } catch (err) {
                    // ignore JSON parse errors
                }
                showNotification(errorMessage, 'error');
            })
            .catch(() => {
                showNotification('Network error. Please check your connection.', 'error');
            });
        });
        
        // Form field focus effects
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                const label = this.previousElementSibling;
                if (label && label.tagName === 'LABEL') {
                    label.style.top = '-0.5rem';
                    label.style.fontSize = '0.8rem';
                    label.style.color = 'var(--primary-color)';
                }
            });
            
            input.addEventListener('blur', function() {
                const label = this.previousElementSibling;
                if (label && label.tagName === 'LABEL' && !this.value) {
                    label.style.top = '1rem';
                    label.style.fontSize = '1rem';
                    label.style.color = 'var(--text-secondary)';
                }
            });
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        document.body.removeChild(notification);
    });
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add notification styles if not already added
    if (!document.getElementById('notification-styles')) {
        addNotificationStyles();
    }
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => hideNotification(notification));
}

function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            document.body.removeChild(notification);
        }
    }, 300);
}

function addNotificationStyles() {
    const styles = document.createElement('style');
    styles.id = 'notification-styles';
    styles.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--bg-primary);
            border-radius: 10px;
            box-shadow: var(--shadow-heavy);
            z-index: 10001;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
        }
        .notification.show {
            transform: translateX(0);
        }
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem 1.5rem;
        }
        .notification-message {
            color: var(--text-primary);
            font-weight: 500;
        }
        .notification-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-secondary);
            margin-left: 1rem;
        }
        .notification-close:hover {
            color: var(--primary-color);
        }
        .notification-success {
            border-left: 4px solid #10b981;
        }
        .notification-error {
            border-left: 4px solid #ef4444;
        }
        .notification-info {
            border-left: 4px solid var(--primary-color);
        }
    `;
    document.head.appendChild(styles);
}

// Mobile Menu Toggle
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

// Parallax Effects
function initParallaxEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-shapes, .floating-card');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Typing Effect for Hero Title
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const titleLines = heroTitle.querySelectorAll('.title-line');
        
        titleLines.forEach((line, index) => {
            const text = line.textContent;
            line.textContent = '';
            
            setTimeout(() => {
                typeText(line, text, 0);
            }, index * 800);
        });
    }
}

function typeText(element, text, index) {
    if (index < text.length) {
        element.textContent += text.charAt(index);
        setTimeout(() => typeText(element, text, index + 1), 100);
    }
}

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    
    // Add progress bar styles
    if (!document.getElementById('progress-styles')) {
        addProgressStyles();
    }
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        const progressBarElement = progressBar.querySelector('.scroll-progress-bar');
        progressBarElement.style.width = scrolled + '%';
    });
}

function addProgressStyles() {
    const styles = document.createElement('style');
    styles.id = 'progress-styles';
    styles.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: transparent;
            z-index: 1001;
        }
        .scroll-progress-bar {
            height: 100%;
            background: var(--gradient-primary);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(styles);
}

// Add CSS for mobile menu
function addMobileMenuStyles() {
    if (!document.getElementById('mobile-menu-styles')) {
        const styles = document.createElement('style');
        styles.id = 'mobile-menu-styles';
        styles.textContent = `
            @media (max-width: 768px) {
                .nav-menu {
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: var(--bg-primary);
                    border-top: 1px solid var(--border-color);
                    padding: 1rem 0;
                    flex-direction: column;
                    gap: 1rem;
                    transform: translateY(-100%);
                    opacity: 0;
                    transition: all 0.3s ease;
                    box-shadow: var(--shadow-medium);
                }
                .nav-menu.active {
                    transform: translateY(0);
                    opacity: 1;
                }
                .nav-toggle.active .hamburger span:nth-child(1) {
                    transform: rotate(45deg) translate(5px, 5px);
                }
                .nav-toggle.active .hamburger span:nth-child(2) {
                    opacity: 0;
                }
                .nav-toggle.active .hamburger span:nth-child(3) {
                    transform: rotate(-45deg) translate(7px, -6px);
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize mobile menu styles
addMobileMenuStyles();

// Add active navigation link highlighting on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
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
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active navigation link
if (!document.getElementById('nav-active-styles')) {
    const styles = document.createElement('style');
    styles.id = 'nav-active-styles';
    styles.textContent = `
        .nav-link.active {
            color: var(--primary-color);
        }
        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(styles);
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
}, 16)); // 60fps

// Add loading animation for page elements
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add CSS for loading state
    if (!document.getElementById('loading-styles')) {
        const styles = document.createElement('style');
        styles.id = 'loading-styles';
        styles.textContent = `
            body:not(.loaded) {
                overflow: hidden;
            }
            body:not(.loaded) .hero-content {
                opacity: 0;
            }
            body.loaded .hero-content {
                opacity: 1;
                transition: opacity 1s ease;
            }
        `;
        document.head.appendChild(styles);
    }
});

// Add cursor effects (optional enhancement)
function initCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add cursor styles
    if (!document.getElementById('cursor-styles')) {
        const styles = document.createElement('style');
        styles.id = 'cursor-styles';
        styles.textContent = `
            .custom-cursor {
                position: fixed;
                width: 20px;
                height: 20px;
                background: var(--primary-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                opacity: 0.7;
                transform: translate(-50%, -50%);
                transition: transform 0.1s ease;
                mix-blend-mode: difference;
            }
            .custom-cursor.hover {
                transform: translate(-50%, -50%) scale(2);
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-item');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        element.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// Initialize cursor effects (uncomment to enable)
// initCursorEffects();

// 3D Effects and Animations
function init3DEffects() {
    // Add 3D click effects to all interactive elements
    const interactiveElements = document.querySelectorAll('button, .btn, .project-card, .nav-link, .social-link, .floating-card, .achievement-item, .download-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            // Add click animation class
            this.style.transform = 'scale(0.95) rotateX(5deg) rotateY(5deg)';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
        
        // Add 3D hover effects
        element.addEventListener('mouseenter', function() {
            if (!this.classList.contains('nav-link')) {
                this.style.transition = 'all 0.3s ease';
            }
        });
    });
    
    // Enhanced 3D project card interactions
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg) rotateY(5deg) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg) scale(1)';
            this.style.boxShadow = '';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
    });
    
    // 3D floating shapes interaction
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach(shape => {
        shape.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'rotateY(360deg) scale(1.5)';
            this.style.opacity = '0.3';
            
            setTimeout(() => {
                this.style.animation = 'float 6s ease-in-out infinite';
                this.style.transform = '';
                this.style.opacity = '0.1';
            }, 1000);
        });
    });
    
    // 3D form interactions
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        if (input) {
            input.addEventListener('focus', function() {
                group.style.transform = 'translateY(-2px) rotateX(1deg)';
                group.style.boxShadow = '0 5px 15px rgba(99, 102, 241, 0.2)';
            });
            
            input.addEventListener('blur', function() {
                group.style.transform = '';
                group.style.boxShadow = '';
            });
        }
    });
}

// Page Load 3D Animations
function initPageLoadAnimations() {
    // Add page load animation class to body
    document.body.classList.add('page-load');
    
    // Staggered 3D entrance animations for sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px) rotateX(-30deg) scale(0.8)';
        
        setTimeout(() => {
            section.style.transition = 'all 1s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
        }, index * 200);
    });
    
    // 3D hero title animation
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const titleLines = heroTitle.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            line.style.transform = 'translateY(50px) rotateX(-30deg) scale(0.8)';
            line.style.opacity = '0';
            
            setTimeout(() => {
                line.style.transition = 'all 0.8s ease';
                line.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
                line.style.opacity = '1';
            }, index * 300 + 500);
        });
    }
    
    // 3D floating cards entrance
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.style.transform = 'translateY(100px) rotateX(-45deg) scale(0.5)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            card.style.transition = 'all 1s ease';
            card.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
            card.style.opacity = '1';
        }, 1000 + index * 200);
    });
    
    // 3D project cards entrance
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.transform = 'translateY(80px) rotateX(-20deg) scale(0.8)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s ease';
            card.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
            card.style.opacity = '1';
        }, 1500 + index * 150);
    });
}


// Scroll Flow Animations
function initScrollFlowAnimations() {
    // Get all sections and elements that should have flow animations
    const flowElements = document.querySelectorAll('section, .hero-content, .about-content, .skills-content, .projects-grid, .achievements-grid, .contact-form, .resume-section');
    
    // Create intersection observer for flow animations
    const flowObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add flow animation classes based on element type
                if (element.classList.contains('hero-content')) {
                    element.classList.add('flow-scale-up', 'flow-visible');
                } else if (element.classList.contains('about-content')) {
                    element.classList.add('flow-from-left', 'flow-visible');
                } else if (element.classList.contains('skills-content')) {
                    element.classList.add('flow-from-right', 'flow-visible');
                } else if (element.classList.contains('projects-grid')) {
                    element.classList.add('flow-hidden', 'flow-visible');
                    // Add staggered animations to project cards
                    const projectCards = element.querySelectorAll('.project-card');
                    projectCards.forEach((card, index) => {
                        card.classList.add('flow-hidden', 'flow-stagger-' + (index + 1));
                        setTimeout(() => {
                            card.classList.add('flow-visible');
                        }, index * 200);
                    });
                } else if (element.classList.contains('achievements-grid')) {
                    element.classList.add('flow-hidden', 'flow-visible');
                    // Add staggered animations to achievement items
                    const achievementItems = element.querySelectorAll('.achievement-item');
                    achievementItems.forEach((item, index) => {
                        item.classList.add('flow-hidden', 'flow-stagger-' + (index + 1));
                        setTimeout(() => {
                            item.classList.add('flow-visible');
                        }, index * 150);
                    });
                } else if (element.classList.contains('contact-form')) {
                    element.classList.add('flow-scale-up', 'flow-visible');
                } else if (element.classList.contains('resume-section')) {
                    element.classList.add('flow-from-left', 'flow-visible');
                } else {
                    // Default flow from bottom for sections
                    element.classList.add('flow-hidden', 'flow-visible');
                }
                
                // Unobserve after animation to prevent re-triggering
                flowObserver.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all flow elements
    flowElements.forEach(element => {
        // Add initial hidden state
        if (!element.classList.contains('hero-content')) {
            element.classList.add('flow-hidden');
        }
        flowObserver.observe(element);
    });
    
    // Enhanced flow animations for specific elements
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.classList.add('flow-from-left');
        
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('flow-visible');
                    }, index * 100);
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        skillObserver.observe(item);
    });
    
    // Floating cards flow animation
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.classList.add('flow-scale-up');
        
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('flow-visible');
                    }, index * 200);
                    cardObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        cardObserver.observe(card);
    });
    
    // Hero shapes flow animation
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        shape.classList.add('flow-scale-up');
        
        const shapeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('flow-visible');
                    }, index * 300);
                    shapeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        shapeObserver.observe(shape);
    });
}

// Resume download helper
function initResumeDownload() {
    const downloadLink = document.querySelector('.download-btn');
    if (!downloadLink) return;

    downloadLink.addEventListener('click', async function(e) {
        const href = downloadLink.getAttribute('href') || 'resume.pdf';
        const downloadName = downloadLink.getAttribute('download') || 'resume.pdf';

        if (!href || href === '#') {
            e.preventDefault();
            showNotification('Resume file not linked. Please add resume.pdf to project root.', 'error');
            return;
        }

        // Force a direct download via Blob to avoid blank PDF viewer tabs
        e.preventDefault();
        try {
            const response = await fetch(href, { cache: 'no-store' });
            if (!response.ok) {
                showNotification('Resume not found at ' + href + '. Ensure the file exists.', 'error');
                return;
            }
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = downloadName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (err) {
            // If fetch fails (e.g., when opened via file://), fall back to default behavior
            window.location.href = href;
        }
    });
}
