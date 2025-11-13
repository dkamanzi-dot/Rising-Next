// RiseNext Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking on a link
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            if (hamburger) {
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--white)';
            header.style.backdropFilter = 'none';
        }
    });

    // Initialize dynamic content from config
    initializeDynamicContent();

    // Initialize animations
    initializeAnimations();

    // Handle video fallback
    handleVideoFallback();

    // Initialize current year in copyright
    initializeCurrentYear();
});

// Initialize Dynamic Content from Config
function initializeDynamicContent() {
    // Initialize team members
    initializeTeamMembers();

    // Initialize initiatives
    initializeInitiatives();

    // Initialize contact info
    initializeContactInfo();

    // Initialize social media links
    initializeSocialMedia();
}

// Initialize Team Members from Config
function initializeTeamMembers() {
    const teamGrid = document.querySelector('.team-grid');
    if (!teamGrid || !window.RiseNextConfig) return;

    teamGrid.innerHTML = '';

    window.RiseNextConfig.teamMembers.forEach(member => {
        const memberElement = document.createElement('div');
        memberElement.className = 'team-member';
        memberElement.innerHTML = `
            <div class="member-image">
                <img src="${member.image}" alt="${member.name} - ${member.role}" onerror="this.src='images/placeholder.jpg'">
                <div class="member-social">
                    ${member.social.linkedin !== '#' ? `<a href="${member.social.linkedin}" target="_blank"><i class="fab fa-linkedin-in"></i></a>` : ''}
                    ${member.social.twitter !== '#' ? `<a href="${member.social.twitter}" target="_blank"><i class="fab fa-twitter"></i></a>` : ''}
                </div>
            </div>
            <div class="member-info">
                <h3>${member.name}</h3>
                <span class="role">${member.role}</span>
                <p>${member.bio}</p>
            </div>
        `;
        teamGrid.appendChild(memberElement);
    });
}

// Initialize Initiatives from Config
function initializeInitiatives() {
    const initiativesGrid = document.querySelector('.initiatives-grid');
    if (!initiativesGrid || !window.RiseNextConfig) return;

    initiativesGrid.innerHTML = '';

    window.RiseNextConfig.initiatives.forEach(initiative => {
        const initiativeElement = document.createElement('div');
        initiativeElement.className = 'initiative-card';
        initiativeElement.innerHTML = `
            <div class="initiative-icon">
                <i class="${initiative.icon}"></i>
            </div>
            <div class="initiative-content">
                <h3>${initiative.title}</h3>
                <p>${initiative.description}</p>
                <div class="initiative-meta">
                    <span class="status ${initiative.status.toLowerCase().replace(' ', '-')}">${initiative.status}</span>
                    <span class="impact">${initiative.impact}</span>
                </div>
            </div>
            <div class="initiative-image">
                <img src="${initiative.image}" alt="${initiative.title}" onerror="this.src='images/initiatives/placeholder.jpg'">
            </div>
        `;
        initiativesGrid.appendChild(initiativeElement);
    });
}

// Initialize Contact Information
function initializeContactInfo() {
    if (!window.RiseNextConfig) return;

    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        const icon = item.querySelector('i');
        if (icon) {
            if (icon.classList.contains('fa-map-marker-alt')) {
                item.querySelector('p').textContent = window.RiseNextConfig.contact.address;
            } else if (icon.classList.contains('fa-envelope')) {
                const emailParagraphs = item.querySelectorAll('p');
                if (emailParagraphs.length >= 2) {
                    emailParagraphs[0].textContent = window.RiseNextConfig.contact.email;
                    emailParagraphs[1].textContent = 'info@risenext.org';
                }
            } else if (icon.classList.contains('fa-phone')) {
                const phoneParagraphs = item.querySelectorAll('p');
                if (phoneParagraphs.length >= 2) {
                    phoneParagraphs[0].textContent = window.RiseNextConfig.contact.phone;
                    phoneParagraphs[1].textContent = '+250 788 765 432';
                }
            } else if (icon.classList.contains('fa-clock')) {
                const hoursParagraphs = item.querySelectorAll('p');
                if (hoursParagraphs.length >= 2) {
                    hoursParagraphs[0].textContent = 'Monday - Friday: 9:00 AM - 5:00 PM';
                    hoursParagraphs[1].textContent = 'Saturday: 10:00 AM - 2:00 PM';
                }
            }
        }
    });
}

// Initialize Social Media Links
function initializeSocialMedia() {
    if (!window.RiseNextConfig) return;

    const socialIcons = document.querySelectorAll('.social-icons a');
    socialIcons.forEach(icon => {
        const socialClass = Array.from(icon.querySelector('i').classList).find(cls => 
            cls.includes('facebook') || cls.includes('twitter') || cls.includes('instagram') || cls.includes('linkedin') || cls.includes('youtube')
        );
        
        if (socialClass) {
            let platform = socialClass.replace('fab fa-', '').replace('-f', '').replace('-in', '');
            if (platform === 'linkedin') platform = 'linkedin';
            if (platform === 'youtube') platform = 'youtube';
            
            if (window.RiseNextConfig.socialMedia[platform]) {
                icon.href = window.RiseNextConfig.socialMedia[platform];
                icon.target = '_blank';
            }
        }
    });
}

// Initialize Animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.link-card, .team-member, .initiative-card, .value-card, .collab-card, .impact-card, .process-step, .faq-item, .team-preview-member, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

// Handle Video Fallback
function handleVideoFallback() {
    const heroVideo = document.querySelector('.hero-video video');
    if (heroVideo) {
        heroVideo.addEventListener('error', function() {
            const videoContainer = this.parentElement;
            const fallback = videoContainer.querySelector('.video-fallback');
            if (fallback) {
                fallback.style.display = 'block';
                this.style.display = 'none';
            }
        });

        // Check if video can play
        heroVideo.addEventListener('canplay', function() {
            console.log('Hero video loaded successfully');
        });

        heroVideo.addEventListener('loadstart', function() {
            console.log('Hero video loading started');
        });
    }
}

// Initialize Current Year in Copyright
function initializeCurrentYear() {
    const copyrightElements = document.querySelectorAll('.copyright p');
    const currentYear = new Date().getFullYear();
    
    copyrightElements.forEach(element => {
        element.innerHTML = element.innerHTML.replace('2024', currentYear);
    });
}

// Form handling (for contact page)
function handleContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;

            // Show loading state
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                // Show success message
                showNotification('Thank you for your message! We will get back to you soon.', 'success');
                
                // Reset form
                this.reset();
                
                // Reset button
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
}

// Show notification
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.form-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `form-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;

    // Add close button functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', function() {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);

    document.body.appendChild(notification);

    // Add CSS animations if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                padding: 5px;
                margin-left: auto;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize contact form when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    handleContactForm();
});