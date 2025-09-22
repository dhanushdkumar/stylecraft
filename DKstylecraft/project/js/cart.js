// Shopping cart functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeCartPage();
});

function initializeCartPage() {
    renderCartItems();
    updateCartSummary();
    initializePromoCode();
    loadRecommendedProducts();
    initializeCheckoutButton();
}

// Render cart items
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartContainer = document.getElementById('emptyCart');
    
    if (!cartItemsContainer || !emptyCartContainer) return;

    const cart = getCart();
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCartContainer.style.display = 'block';
        return;
    }

    cartItemsContainer.style.display = 'block';
    emptyCartContainer.style.display = 'none';

    cartItemsContainer.innerHTML = cart.map(item => {
        const product = getProductById(item.productId);
        if (!product) return '';

        const itemTotal = product.price * item.quantity;

        return `
            <div class="cart-item" data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">
                <div class="item-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="item-details">
                    <h3 class="item-name">${product.name}</h3>
                    <div class="item-options">
                        ${item.size ? `<span>Size: ${item.size}</span>` : ''}
                        ${item.color ? `<span>Color: ${item.color}</span>` : ''}
                    </div>
                    <div class="item-price">${formatPrice(product.price)}</div>
                    <div class="item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn decrease-qty" data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">-</button>
                            <input type="number" class="qty-input" value="${item.quantity}" min="1" max="10" 
                                   data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">
                            <button class="qty-btn increase-qty" data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">+</button>
                        </div>
                        <div class="item-total">${formatPrice(itemTotal)}</div>
                    </div>
                    <div class="item-meta-actions">
                        <button class="save-later" data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">
                            Save for Later
                        </button>
                        <button class="remove-item" data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Initialize cart item event listeners
    initializeCartItemEvents();
}

// Initialize cart item event listeners
function initializeCartItemEvents() {
    // Quantity controls
    document.querySelectorAll('.decrease-qty').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const size = this.dataset.size;
            const color = this.dataset.color;
            const input = this.nextElementSibling;
            const currentQty = parseInt(input.value);
            
            if (currentQty > 1) {
                const newQty = currentQty - 1;
                input.value = newQty;
                updateCartItemQuantity(productId, size, color, newQty);
                updateCartDisplay();
            }
        });
    });

    document.querySelectorAll('.increase-qty').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const size = this.dataset.size;
            const color = this.dataset.color;
            const input = this.previousElementSibling;
            const currentQty = parseInt(input.value);
            const maxQty = parseInt(input.max) || 10;
            
            if (currentQty < maxQty) {
                const newQty = currentQty + 1;
                input.value = newQty;
                updateCartItemQuantity(productId, size, color, newQty);
                updateCartDisplay();
            }
        });
    });

    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', function() {
            const productId = this.dataset.productId;
            const size = this.dataset.size;
            const color = this.dataset.color;
            const newQty = parseInt(this.value);
            const min = parseInt(this.min) || 1;
            const max = parseInt(this.max) || 10;
            
            if (newQty < min) {
                this.value = min;
                updateCartItemQuantity(productId, size, color, min);
            } else if (newQty > max) {
                this.value = max;
                updateCartItemQuantity(productId, size, color, max);
            } else {
                updateCartItemQuantity(productId, size, color, newQty);
            }
            
            updateCartDisplay();
        });
    });

    // Remove item buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const size = this.dataset.size;
            const color = this.dataset.color;
            
            if (confirm('Are you sure you want to remove this item from your cart?')) {
                removeFromCart(productId, size, color);
                updateCartDisplay();
            }
        });
    });

    // Save for later buttons
    document.querySelectorAll('.save-later').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const size = this.dataset.size;
            const color = this.dataset.color;
            
            // Add to wishlist
            const wishlist = getWishlist();
            if (!wishlist.includes(productId)) {
                wishlist.push(productId);
                saveWishlist(wishlist);
            }
            
            // Remove from cart
            removeFromCart(productId, size, color);
            updateCartDisplay();
            
            showNotification('Item saved to wishlist!', 'success');
        });
    });
}

// Update cart display
function updateCartDisplay() {
    renderCartItems();
    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const cart = getCart();
    const subtotal = getCartTotal();
    const shipping = subtotal >= 75 ? 0 : 9.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    // Update summary elements
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');

    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (shippingElement) {
        shippingElement.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    }
    if (taxElement) taxElement.textContent = formatPrice(tax);
    if (totalElement) totalElement.textContent = formatPrice(total);

    // Update checkout button state
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        if (cart.length === 0) {
            checkoutBtn.textContent = 'Cart is Empty';
        } else {
            checkoutBtn.textContent = `Proceed to Checkout (${formatPrice(total)})`;
        }
    }
}

// Initialize promo code functionality
function initializePromoCode() {
    const promoForm = document.querySelector('.promo-input');
    const applyPromoBtn = document.getElementById('applyPromo');
    const promoInput = document.getElementById('promoCode');

    if (!applyPromoBtn || !promoInput) return;

    applyPromoBtn.addEventListener('click', function() {
        const promoCode = promoInput.value.trim().toUpperCase();
        
        if (!promoCode) {
            showNotification('Please enter a promo code.', 'error');
            return;
        }

        // Simulate promo code validation
        const validPromoCodes = {
            'SAVE10': { discount: 0.10, type: 'percentage', description: '10% off' },
            'WELCOME20': { discount: 0.20, type: 'percentage', description: '20% off' },
            'FREESHIP': { discount: 9.99, type: 'fixed', description: 'Free shipping' },
            'NEWUSER': { discount: 15, type: 'fixed', description: '$15 off' }
        };

        if (validPromoCodes[promoCode]) {
            const promo = validPromoCodes[promoCode];
            applyPromoCode(promoCode, promo);
            showNotification(`Promo code applied! ${promo.description}`, 'success');
            promoInput.value = '';
            this.textContent = 'Applied';
            this.disabled = true;
        } else {
            showNotification('Invalid promo code.', 'error');
        }
    });

    // Enter key support
    promoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyPromoBtn.click();
        }
    });
}

// Apply promo code
function applyPromoCode(code, promo) {
    // Store applied promo code
    localStorage.setItem('appliedPromo', JSON.stringify({ code, promo }));
    
    // Update cart summary with discount
    updateCartSummaryWithPromo();
}

// Update cart summary with promo code discount
function updateCartSummaryWithPromo() {
    const appliedPromo = JSON.parse(localStorage.getItem('appliedPromo') || 'null');
    if (!appliedPromo) {
        updateCartSummary();
        return;
    }

    const cart = getCart();
    const subtotal = getCartTotal();
    let shipping = subtotal >= 75 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    
    let discount = 0;
    if (appliedPromo.promo.type === 'percentage') {
        discount = subtotal * appliedPromo.promo.discount;
    } else {
        discount = appliedPromo.promo.discount;
        // If it's a shipping discount, apply to shipping
        if (appliedPromo.code === 'FREESHIP') {
            shipping = Math.max(0, shipping - discount);
            discount = 0;
        }
    }

    const total = Math.max(0, subtotal - discount + shipping + tax);

    // Update summary elements
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');

    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (shippingElement) {
        shippingElement.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    }
    if (taxElement) taxElement.textContent = formatPrice(tax);
    if (totalElement) totalElement.textContent = formatPrice(total);

    // Add discount row if not exists
    let discountRow = document.querySelector('.discount-row');
    if (!discountRow && discount > 0) {
        discountRow = document.createElement('div');
        discountRow.className = 'summary-row discount-row';
        discountRow.innerHTML = `
            <span>Discount (${appliedPromo.code}):</span>
            <span style="color: #48bb78;">-${formatPrice(discount)}</span>
        `;
        
        const summaryDivider = document.querySelector('.summary-divider');
        if (summaryDivider) {
            summaryDivider.parentNode.insertBefore(discountRow, summaryDivider);
        }
    } else if (discountRow && discount > 0) {
        discountRow.innerHTML = `
            <span>Discount (${appliedPromo.code}):</span>
            <span style="color: #48bb78;">-${formatPrice(discount)}</span>
        `;
    }

    // Update checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        if (cart.length === 0) {
            checkoutBtn.textContent = 'Cart is Empty';
        } else {
            checkoutBtn.textContent = `Proceed to Checkout (${formatPrice(total)})`;
        }
    }
}

// Load recommended products
function loadRecommendedProducts() {
    const recommendedContainer = document.getElementById('recommendedProducts');
    if (!recommendedContainer) return;

    const cart = getCart();
    if (cart.length === 0) {
        // Show popular products if cart is empty
        const popularProducts = products
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);
        
        recommendedContainer.innerHTML = popularProducts
            .map(product => createProductCard(product))
            .join('');
    } else {
        // Show products related to cart items
        const cartProductIds = cart.map(item => item.productId);
        const cartProducts = cartProductIds.map(id => getProductById(id)).filter(Boolean);
        const categories = [...new Set(cartProducts.map(p => p.category))];
        
        const relatedProducts = products
            .filter(product => 
                categories.includes(product.category) && 
                !cartProductIds.includes(product.id)
            )
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);
        
        recommendedContainer.innerHTML = relatedProducts
            .map(product => createProductCard(product))
            .join('');
    }

    // Update wishlist UI for recommended products
    setTimeout(updateWishlistUI, 100);
}

// Initialize checkout button
function initializeCheckoutButton() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (!checkoutBtn) return;

    checkoutBtn.addEventListener('click', function() {
        const cart = getCart();
        if (cart.length === 0) {
            showNotification('Your cart is empty.', 'error');
            return;
        }

        // Check if user is logged in
        const currentUser = getCurrentUser();
        if (!currentUser) {
            if (confirm('You need to be logged in to checkout. Would you like to login now?')) {
                window.location.href = 'login.html?return=checkout.html';
            }
            return;
        }

        // Proceed to checkout
        window.location.href = 'checkout.html';
    });
}

// Clear cart functionality
function clearCartConfirm() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        clearCart();
        updateCartDisplay();
        showNotification('Cart cleared.', 'info');
    }
}

// Export cart data for checkout
function getCartForCheckout() {
    const cart = getCart();
    const appliedPromo = JSON.parse(localStorage.getItem('appliedPromo') || 'null');
    
    const cartItems = cart.map(item => {
        const product = getProductById(item.productId);
        return {
            ...item,
            product,
            itemTotal: product ? product.price * item.quantity : 0
        };
    }).filter(item => item.product);

    const subtotal = cartItems.reduce((total, item) => total + item.itemTotal, 0);
    let shipping = subtotal >= 75 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    
    let discount = 0;
    if (appliedPromo) {
        if (appliedPromo.promo.type === 'percentage') {
            discount = subtotal * appliedPromo.promo.discount;
        } else {
            discount = appliedPromo.promo.discount;
            if (appliedPromo.code === 'FREESHIP') {
                shipping = Math.max(0, shipping - discount);
                discount = 0;
            }
        }
    }

    const total = Math.max(0, subtotal - discount + shipping + tax);

    return {
        items: cartItems,
        subtotal,
        shipping,
        tax,
        discount,
        total,
        appliedPromo
    };
}

// Initialize cart page on load
document.addEventListener('DOMContentLoaded', function() {
    // Check for applied promo code and update display
    const appliedPromo = JSON.parse(localStorage.getItem('appliedPromo') || 'null');
    if (appliedPromo) {
        updateCartSummaryWithPromo();
        
        // Update promo button state
        const applyPromoBtn = document.getElementById('applyPromo');
        if (applyPromoBtn) {
            applyPromoBtn.textContent = 'Applied';
            applyPromoBtn.disabled = true;
        }
    }
});

// Handle quantity changes with debouncing
let quantityUpdateTimeout;
function debouncedQuantityUpdate(productId, size, color, quantity) {
    clearTimeout(quantityUpdateTimeout);
    quantityUpdateTimeout = setTimeout(() => {
        updateCartItemQuantity(productId, size, color, quantity);
        updateCartDisplay();
    }, 300);
}