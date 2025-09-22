// Main JavaScript file for common functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeCommonFeatures();
});

function initializeCommonFeatures() {
    initializeNavigation();
    initializeSearch();
    initializeCartCount();
    initializeUserStatus();
    initializeMobileMenu();
    initializeNewsletterForm();
    initializeScrollEffects();
}

// Navigation functionality
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    let searchTimeout;
    
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();
        
        if (query.length > 2) {
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        }
    });

    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = e.target.value.trim();
            if (query) {
                window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}

function performSearch(query) {
    // Show search suggestions (could be implemented as dropdown)
    console.log('Searching for:', query);
    // This would typically show a dropdown with suggestions
}

// Cart count functionality
function initializeCartCount() {
    updateCartCount();
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (!cartCountElement) return;

    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
    // Add animation when count changes
    cartCountElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);
}

// User status functionality
function initializeUserStatus() {
    const userIcon = document.getElementById('userIcon');
    if (!userIcon) return;

    const currentUser = getCurrentUser();
    if (currentUser) {
        userIcon.innerHTML = '<i class="fas fa-user-circle"></i>';
        userIcon.href = 'dashboard.html';
        userIcon.title = `Hello, ${currentUser.name}`;
    } else {
        userIcon.innerHTML = '<i class="fas fa-user"></i>';
        userIcon.href = 'login.html';
        userIcon.title = 'Login / Sign Up';
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!mobileMenuToggle || !navMenu) return;

    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// Newsletter form functionality
function initializeNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = e.target.querySelector('input[type="email"]').value;
        if (!email) return;

        // Simulate newsletter signup
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        e.target.reset();
    });
}

// Scroll effects
function initializeScrollEffects() {
    // Smooth scrolling for anchor links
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

    // Animate elements on scroll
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

    // Observe elements with fade-in animation
    document.querySelectorAll('.product-card, .category-card, .value-card, .team-member').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Product card functionality
function createProductCard(product) {
    const badges = [];
    if (product.isNew) badges.push('<span class="badge badge-new">New</span>');
    if (product.isSale) badges.push('<span class="badge badge-sale">Sale</span>');

    const originalPriceHTML = product.originalPrice 
        ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` 
        : '';

    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badges">
                    ${badges.join('')}
                </div>
                <div class="product-actions">
                    <button class="action-btn wishlist-btn" onclick="toggleWishlist('${product.id}')" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="action-btn quick-view-btn" onclick="quickView('${product.id}')" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">(${product.reviewCount})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    ${originalPriceHTML}
                </div>
                <button class="quick-add" onclick="addToCart('${product.id}', 1, '${product.sizes[0]}', '${product.colors[0]}')">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Cart functionality
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId, quantity = 1, size = '', color = '') {
    const product = getProductById(productId);
    if (!product) return;

    const cart = getCart();
    const existingItemIndex = cart.findIndex(item => 
        item.productId === productId && 
        item.size === size && 
        item.color === color
    );

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({
            productId,
            quantity,
            size: size || product.sizes[0] || '',
            color: color || product.colors[0] || '',
            addedAt: new Date().toISOString()
        });
    }

    saveCart(cart);
    showNotification('Product added to cart!', 'success');
}

function removeFromCart(productId, size, color) {
    const cart = getCart();
    const updatedCart = cart.filter(item => 
        !(item.productId === productId && item.size === size && item.color === color)
    );
    saveCart(updatedCart);
    showNotification('Product removed from cart!', 'info');
}

function updateCartItemQuantity(productId, size, color, quantity) {
    const cart = getCart();
    const itemIndex = cart.findIndex(item => 
        item.productId === productId && 
        item.size === size && 
        item.color === color
    );

    if (itemIndex > -1) {
        if (quantity <= 0) {
            cart.splice(itemIndex, 1);
        } else {
            cart[itemIndex].quantity = quantity;
        }
        saveCart(cart);
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => {
        const product = getProductById(item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

// Wishlist functionality
function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist') || '[]');
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(productId) {
    const wishlist = getWishlist();
    const index = wishlist.indexOf(productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist!', 'info');
    } else {
        wishlist.push(productId);
        showNotification('Added to wishlist!', 'success');
    }

    saveWishlist(wishlist);
    updateWishlistUI();
}

function updateWishlistUI() {
    const wishlist = getWishlist();
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    
    wishlistButtons.forEach(btn => {
        const productId = btn.closest('[data-product-id]')?.dataset.productId;
        if (productId && wishlist.includes(productId)) {
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.classList.add('active');
        } else {
            btn.innerHTML = '<i class="far fa-heart"></i>';
            btn.classList.remove('active');
        }
    });
}

// User management
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function saveUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    initializeUserStatus();
}

function logout() {
    localStorage.removeItem('currentUser');
    showNotification('You have been logged out.', 'info');
    window.location.href = 'index.html';
}

// Quick view functionality
function quickView(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Redirect to product page for now (could implement modal)
    window.location.href = `product.html?id=${productId}`;
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        ${message}
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        zIndex: '2000',
        minWidth: '300px',
        maxWidth: '400px',
        padding: '1rem',
        borderRadius: '8px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });

    // Add to document
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle'
    };
    return icons[type] || 'info-circle';
}

// URL parameter utilities
function getURLParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function setURLParameter(name, value) {
    const url = new URL(window.location.href);
    url.searchParams.set(name, value);
    window.history.pushState({}, '', url.toString());
}

// Loading states
function showLoading(container) {
    if (typeof container === 'string') {
        container = document.getElementById(container);
    }
    if (!container) return;

    container.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading...</p>
        </div>
    `;
}

function hideLoading() {
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => el.remove());
}

// Form validation utilities
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return re.test(password);
}

function getPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    const levels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    return levels[strength] || 'Very Weak';
}

// Modal utilities
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialize modal close buttons
document.addEventListener('DOMContentLoaded', function() {
    // Close modals when clicking the close button or outside the modal
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('close') || e.target.classList.contains('modal')) {
            const modal = e.target.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // Close modals with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModals = document.querySelectorAll('.modal.active');
            activeModals.forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });
});

// Initialize wishlist UI on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(updateWishlistUI, 100);
});

// Product grid click handlers
document.addEventListener('click', function(e) {
    const productCard = e.target.closest('.product-card');
    if (productCard && !e.target.closest('button')) {
        const productId = productCard.dataset.productId;
        if (productId) {
            window.location.href = `product.html?id=${productId}`;
        }
    }
});

// Initialize featured products on homepage
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    document.addEventListener('DOMContentLoaded', function() {
        const featuredProductsContainer = document.getElementById('featuredProducts');
        if (featuredProductsContainer) {
            // Show featured products (first 8)
            const featuredProducts = products.slice(0, 8);
            featuredProductsContainer.innerHTML = featuredProducts
                .map(product => createProductCard(product))
                .join('');
            
            // Update wishlist UI after rendering
            setTimeout(updateWishlistUI, 100);
        }
    });
}