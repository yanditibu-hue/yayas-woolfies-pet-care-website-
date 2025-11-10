// JavaScript for Yaya's Woolfies Website

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 1)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Service card animations
    const serviceCards = document.querySelectorAll('.service-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Contact form handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                showAlert('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate form submission
            showAlert('Thank you for your message! We\'ll get back to you soon.', 'success');
            this.reset();
        });
    }

    // Alert function
    function showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        const container = document.querySelector('.container');
        container.insertBefore(alertDiv, container.firstChild);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }

    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.product-card .btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.closest('.product-content').querySelector('h5').textContent;
            const productPrice = this.closest('.product-content').querySelector('.price').textContent;
            
            // Animation effect
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = 'Add to Cart';
                this.disabled = false;
            }, 2000);
            
            showAlert(`Added ${productName} to cart!`, 'success');
        });
    });

    // Search functionality
    const searchIcon = document.querySelector('.fa-search').closest('a');
    searchIcon.addEventListener('click', function(e) {
        e.preventDefault();
        const searchTerm = prompt('What are you looking for?');
        if (searchTerm) {
            showAlert(`Searching for: ${searchTerm}`, 'success');
        }
    });

    // Login button functionality
    const loginButton = document.querySelector('.btn-pink[href="#"]');
    if (loginButton) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            showAlert('Login feature coming soon!', 'success');
        });
    }
});

// Additional animations on scroll
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.service-card, .product-card, .about-img');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // If element is in viewport
        if (position.top < window.innerHeight && position.bottom >= 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize all animations
function initAnimations() {
    // Add loading animation to all interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .nav-link, .service-card, .product-card');
    
    interactiveElements.forEach(element => {
        element.style.transition = 'all 0.3s ease';
    });
}

// Call initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', initAnimations);