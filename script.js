// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    initializeTrackingForm();
    initializeContactForm();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Scroll effects
function initializeScrollEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Navbar background opacity based on scroll
        if (currentScrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .metric, .contact-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Tracking form functionality
function initializeTrackingForm() {
    const trackingForm = document.getElementById('trackingForm');
    const trackingResult = document.getElementById('trackingResult');
    const trackingNumber = document.getElementById('trackingNumber');
    
    trackingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const trackingNum = trackingNumber.value.trim();
        
        if (trackingNum) {
            // Show loading state
            showTrackingLoading();
            
            // Simulate API call with setTimeout
            setTimeout(() => {
                showTrackingResult(trackingNum);
            }, 1500);
        }
    });
    
    function showTrackingLoading() {
        trackingResult.innerHTML = `
            <div class="tracking-info">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Searching for your shipment...</p>
                </div>
            </div>
        `;
        trackingResult.style.display = 'block';
    }
    
    function showTrackingResult(trackingNum) {
        const trackingData = generateTrackingData(trackingNum);
        
        trackingResult.innerHTML = `
            <div class="tracking-info">
                <h3>Shipment Status - ${trackingNum}</h3>
                <div class="status-timeline">
                    ${generateStatusTimeline(trackingData.status)}
                </div>
                <div class="tracking-details">
                    <p><strong>Estimated Delivery:</strong> <span>${trackingData.estimatedDelivery}</span></p>
                    <p><strong>Current Location:</strong> <span>${trackingData.currentLocation}</span></p>
                    <p><strong>Temperature:</strong> <span>${trackingData.temperature}</span></p>
                    <p><strong>Last Updated:</strong> <span>${trackingData.lastUpdated}</span></p>
                </div>
            </div>
        `;
        
        // Animate the result appearance
        setTimeout(() => {
            trackingResult.querySelector('.tracking-info').style.opacity = '1';
            trackingResult.querySelector('.tracking-info').style.transform = 'translateY(0)';
        }, 100);
    }
    
    function generateTrackingData(trackingNum) {
        // Generate realistic tracking data based on tracking number
        const statuses = ['confirmed', 'transit', 'delivery', 'delivered'];
        const locations = [
            'Distribution Center - Downtown',
            'Sorting Facility - North',
            'Local Delivery Hub',
            'Out for Delivery'
        ];
        const temperatures = ['2°C - 4°C', '-18°C - -15°C', '0°C - 2°C'];
        
        // Use tracking number to determine status (for demo purposes)
        const statusIndex = trackingNum.length % 4;
        const currentStatus = Math.min(statusIndex + 1, 3);
        
        return {
            status: currentStatus,
            estimatedDelivery: getEstimatedDelivery(),
            currentLocation: locations[Math.min(currentStatus, 3)],
            temperature: temperatures[trackingNum.length % 3],
            lastUpdated: getCurrentTime()
        };
    }
    
    function generateStatusTimeline(currentStatus) {
        const steps = [
            { icon: 'fas fa-check', label: 'Order Confirmed' },
            { icon: 'fas fa-truck-loading', label: 'In Transit' },
            { icon: 'fas fa-route', label: 'Out for Delivery' },
            { icon: 'fas fa-box', label: 'Delivered' }
        ];
        
        return steps.map((step, index) => {
            let className = 'status-step';
            if (index < currentStatus) className += ' completed';
            if (index === currentStatus) className += ' active';
            
            return `
                <div class="${className}">
                    <i class="${step.icon}"></i>
                    <span>${step.label}</span>
                </div>
            `;
        }).join('');
    }
    
    function getEstimatedDelivery() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        
        const options = { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        };
        
        return tomorrow.toLocaleDateString('en-US', options);
    }
    
    function getCurrentTime() {
        return new Date().toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        });
    }
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateContactForm(data)) {
            // Show success message
            showFormMessage('success', 'Thank you for your message! We\'ll get back to you within 24 hours.');
            
            // Reset form
            contactForm.reset();
            
            // Simulate sending data (in real app, this would be an API call)
            console.log('Contact form submission:', data);
        }
    });
    
    function validateContactForm(data) {
        const errors = [];
        
        if (!data.name || data.name.trim().length < 2) {
            errors.push('Please enter a valid name');
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            errors.push('Please enter a valid email address');
        }
        
        if (!data.service) {
            errors.push('Please select a service');
        }
        
        if (!data.message || data.message.trim().length < 10) {
            errors.push('Please enter a detailed message (at least 10 characters)');
        }
        
        if (errors.length > 0) {
            showFormMessage('error', errors.join('<br>'));
            return false;
        }
        
        return true;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showFormMessage(type, message) {
        // Remove existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Insert message before form
        contactForm.parentNode.insertBefore(messageDiv, contactForm);
        
        // Add styles for the message
        messageDiv.style.cssText = `
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            background: ${type === 'success' ? '#dcfce7' : '#fef2f2'};
            border: 1px solid ${type === 'success' ? '#bbf7d0' : '#fecaca'};
            color: ${type === 'success' ? '#166534' : '#dc2626'};
        `;
        
        messageDiv.querySelector('.message-content').style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.5rem;
        `;
        
        // Auto-remove success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageDiv.remove();
            }, 5000);
        }
        
        // Scroll to message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Initialize animations
function initializeAnimations() {
    // Add CSS for loading spinner and form messages
    const style = document.createElement('style');
    style.textContent = `
        .loading-spinner {
            text-align: center;
            padding: 2rem;
        }
        
        .loading-spinner i {
            font-size: 2rem;
            color: #2563eb;
            margin-bottom: 1rem;
        }
        
        .loading-spinner p {
            color: #64748b;
            margin: 0;
        }
        
        .tracking-info {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.5s ease;
        }
        
        .animate-in {
            animation: slideInUp 0.6s ease forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    `;
    document.head.appendChild(style);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some interactive features for enhanced UX
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click-to-copy functionality for contact info
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        const text = item.querySelector('p');
        if (text && (text.textContent.includes('@') || text.textContent.includes('+'))) {
            item.style.cursor = 'pointer';
            item.title = 'Click to copy';
            
            item.addEventListener('click', function() {
                const textToCopy = text.textContent.trim();
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Show temporary feedback
                    const original = item.title;
                    item.title = 'Copied!';
                    setTimeout(() => {
                        item.title = original;
                    }, 2000);
                });
            });
        }
    });
});

// // Counter animation for stats
    const stats = document.querySelectorAll('.stat h3, .number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });


// Counter animation
function animateCounter(element) {
    const target = parseInt(element.textContent.replace('+', ''));
    const duration = 2000; // 2 seconds
    const start = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(startValue + (target - startValue) * easeOutQuart);
        
        element.textContent = current + (element.textContent.includes('+') ? '+' : '');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}