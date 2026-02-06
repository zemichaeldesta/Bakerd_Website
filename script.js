// Make the navbar change style when user scrolls down - gives it a more compact look
// This makes the site feel more polished and saves space as you scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        // Once we've scrolled past 50px, add the 'scrolled' class
        // The CSS handles the actual styling changes
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Set up the fade-in animation for elements as they come into view
// This makes the page feel more dynamic and draws attention to content
const observerOptions = {
    threshold: 0.1, // Start animating when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Trigger a bit before the element actually enters viewport
};

// Watch for elements entering the viewport and add the 'visible' class
// The CSS transition handles the actual fade-in effect
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Find all elements with the fade-in class and start watching them
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Add a nice hover effect to product cards - makes them feel interactive
// When you hover, they lift up slightly and scale up a bit
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Figure out which page we're on and highlight the correct nav link
// This helps users know where they are on the site
document.addEventListener('DOMContentLoaded', () => {
    // Get the current page filename (e.g., 'index.html' or 'about.html')
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Loop through all nav links and mark the current one as active
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Handle different cases - sometimes the URL might be empty or just '/'
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Mobile menu functionality - the hamburger menu for smaller screens
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinksElement = document.getElementById('navLinks');
    
    if (mobileMenuToggle && navLinksElement) {
        // Toggle the menu when clicking the hamburger icon
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navLinksElement.classList.toggle('active');
        });

        // Close the menu when user clicks on any nav link
        // Makes sense - once they've navigated, close the menu
        navLinksElement.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navLinksElement.classList.remove('active');
            });
        });

        // Close menu if user clicks anywhere outside of it
        // Better UX - users expect this behavior
        document.addEventListener('click', (e) => {
            if (!navLinksElement.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navLinksElement.classList.remove('active');
            }
        });
    }
});
