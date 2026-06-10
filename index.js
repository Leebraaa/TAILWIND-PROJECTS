/* ========================================
   APEX-GRID MARITIME - JavaScript
   ======================================== */

// ========================================
// Mobile Menu Toggle
// ========================================
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// ========================================
// Modal Functions
// ========================================
function openModal() {
    const modal = document.getElementById('quoteModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('quoteModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('quoteModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ========================================
// Testimonial Slider
// ========================================
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.testimonial-dot');

function changeTestimonial(index) {
    // Hide current testimonial
    testimonials[currentTestimonial].classList.add('hidden');
    testimonials[currentTestimonial].classList.remove('active');
    dots[currentTestimonial].classList.remove('bg-accent');
    dots[currentTestimonial].classList.add('bg-gray-600');

    // Show new testimonial
    currentTestimonial = index;

    testimonials[currentTestimonial].classList.remove('hidden');
    testimonials[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.remove('bg-gray-600');
    dots[currentTestimonial].classList.add('bg-accent');
}

// Auto-advance testimonials every 5 seconds
let testimonialInterval = setInterval(() => {
    let next = (currentTestimonial + 1) % testimonials.length;
    changeTestimonial(next);
}, 5000);

// Pause auto-advance on hover
document.getElementById('testimonialContainer').addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
});

document.getElementById('testimonialContainer').addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
        let next = (currentTestimonial + 1) % testimonials.length;
        changeTestimonial(next);
    }, 5000);
});

// ========================================
// Scroll Reveal Animation
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Trigger counter animation if it contains a counter
            if (entry.target.querySelector('.counter')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe all scroll-reveal elements
document.querySelectorAll('.scroll-reveal').forEach((el) => {
    observer.observe(el);
});

// ========================================
// Counter Animation
// ========================================
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;
    
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.ceil(current) + '+';
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target + '+';
            }
        };

        updateCounter();
    });
    
    countersAnimated = true;
}

// ========================================
// Track Shipment Function
// ========================================
function trackShipment() {
    const trackingNum = document.getElementById('trackingNumber').value.trim();
    const resultDiv = document.getElementById('trackingResult');

    if (!trackingNum) {
        showToast('Please enter a tracking number', 'error');
        return;
    }

    // Show loading state
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
        <div class="bg-white p-6 rounded-lg text-left">
            <div class="flex items-center justify-center gap-3 py-8">
                <i class="fas fa-spinner fa-spin text-accent text-2xl"></i>
                <span class="text-gray-600">Searching for shipment...</span>
            </div>
        </div>
    `;

    // Simulate API call
    setTimeout(() => {
        resultDiv.innerHTML = `
            <div class="bg-white p-6 rounded-lg text-left">
                <div class="flex items-center justify-between mb-6">
                    <h4 class="text-xl font-bold text-primary">Tracking: ${trackingNum}</h4>
                    <span class="bg-accent text-white px-3 py-1 rounded-full text-sm">In Transit</span>
                </div>
                <div class="space-y-4">
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span class="text-gray-700">Order Received - Lagos Port</span>
                        <span class="text-gray-500 text-sm ml-auto">Jan 15</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span class="text-gray-700">Customs Cleared</span>
                        <span class="text-gray-500 text-sm ml-auto">Jan 16</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                        <span class="text-primary font-semibold">In Transit to Destination</span>
                        <span class="text-gray-500 text-sm ml-auto">Jan 17</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 bg-gray-300 rounded-full"></div>
                        <span class="text-gray-400">Out for Delivery</span>
                        <span class="text-gray-500 text-sm ml-auto">Pending</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 bg-gray-300 rounded-full"></div>
                        <span class="text-gray-400">Delivered</span>
                        <span class="text-gray-500 text-sm ml-auto">Pending</span>
                    </div>
                </div>
            </div>
        `;
    }, 1500);
}

// ========================================
// Form Submission Handler
// ========================================
function handleQuoteSubmit(e) {
    e.preventDefault();
    
    const btn = document.getElementById('submitBtn');
    const spinner = document.getElementById('spinner');
    const btnText = btn.querySelector('span');
    const form = document.getElementById('quoteForm');

    // Show loading state
    spinner.classList.remove('hidden');
    btnText.textContent = 'Submitting...';
    btn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        spinner.classList.add('hidden');
        btnText.textContent = 'Submit Request';
        btn.disabled = false;
        
        closeModal();
        showToast('Quote request submitted successfully! We will contact you soon.');
        form.reset();
    }, 2000);
}

// ========================================
// Toast Notification
// ========================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    
    // Set color based on type
    if (type === 'error') {
        toast.classList.remove('bg-green-500');
        toast.classList.add('bg-red-500');
    } else {
        toast.classList.remove('bg-red-500');
        toast.classList.add('bg-green-500');
    }
    
    // Show toast
    toast.classList.remove('translate-y-20', 'opacity-0');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

// ========================================
// Navbar Scroll Effect
// ========================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const currentScroll = window.pageYOffset;
    
    // Add shadow on scroll
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========================================
// Active Navigation Link Highlighting
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Logo Click - Scroll to Top
// ========================================
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========================================
// Preload Images
// ========================================
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
}

// ========================================
// Lazy Loading for Images
// ========================================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('loading');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// Form Validation
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone);
}

// ========================================
// Phone Number Formatting
// ========================================
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 10) {
        value = value.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    } else if (value.length >= 6) {
        value = value.replace(/(\d{3})(\d{3})/, '$1 $2');
    }
    input.value = value;
}

// ========================================
// Character Counter for Textarea
// ========================================
function updateCharCounter(textarea, counter, max) {
    const current = textarea.value.length;
    counter.textContent = `${current}/${max}`;
    
    if (current > max * 0.9) {
        counter.classList.add('text-red-500');
    } else {
        counter.classList.remove('text-red-500');
    }
}

// ========================================
// Back to Top Button
// ========================================
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'fixed bottom-8 right-8 bg-accent hover:bg-orange-600 text-white w-12 h-12 rounded-full shadow-lg transition-all transform hover:scale-110 z-50 hidden';
    button.id = 'backToTop';
    button.onclick = scrollToTop;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.classList.remove('hidden');
        } else {
            button.classList.add('hidden');
        }
    });
}

// Initialize back to top button
createBackToTopButton();

// ========================================
// Loading Screen (Optional)
// ========================================
window.addEventListener('load', () => {
    // Remove any loading screen
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
    }
    
    // Initialize animations
    preloadImages();
});

// ========================================
// Error Handling
// ========================================
window.addEventListener('error', (e) => {
    console.error('Error:', e.message);
    // Could send to error tracking service
});

// ========================================
// Performance Optimization
// ========================================
// Debounce function for scroll events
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

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// Console Welcome Message
// ========================================
console.log('%c Welcome to Apex-Grid Maritime! ', 'background: #f97316; color: white; font-size: 16px; padding: 10px;');
console.log('%c Built with ❤️ using HTML, CSS & JavaScript ', 'color: #0f172a; font-size: 12px;');

// ========================================
// Initialize Everything on DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // All initialization code runs here
    console.log('Website initialized successfully!');
});

// ========================================
// Service Worker Registration (Optional for PWA)
// ========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => {
        //         console.log('ServiceWorker registration successful');
        //     })
        //     .catch(err => {
        //         console.log('ServiceWorker registration failed: ', err);
        //     });
    });
}

// ========================================
// Analytics Tracking (Optional)
// ========================================
function trackPageView() {
    // Add Google Analytics or other tracking here
    // gtag('config', 'GA_MEASUREMENT_ID');
}

function trackEvent(category, action, label) {
    // Add event tracking here
    // gtag('event', action, {
    //     event_category: category,
    //     event_label: label
    // });
}

// Track form submissions
trackPageView();