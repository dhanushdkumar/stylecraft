// Checkout page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeCheckoutPage();
});

let currentStep = 1;
let checkoutData = {
    shipping: {},
    payment: {},
    items: [],
    totals: {}
};

function initializeCheckoutPage() {
    // Check if user is logged in
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login to continue with checkout.', 'error');
        window.location.href = 'login.html?return=checkout.html';
        return;
    }

    // Check if cart has items
    const cart = getCart();
    if (cart.length === 0) {
        showNotification('Your cart is empty.', 'error');
        window.location.href = 'cart.html';
        return;
    }

    loadCheckoutData();
    initializeSteps();
    initializeShippingForm();
    initializePaymentMethods();
    initializeOrderReview();
    renderOrderSummary();
}

// Load checkout data from cart
function loadCheckoutData() {
    const cartData = getCartForCheckout();
    checkoutData.items = cartData.items;
    checkoutData.totals = {
        subtotal: cartData.subtotal,
        shipping: cartData.shipping,
        tax: cartData.tax,
        discount: cartData.discount,
        total: cartData.total
    };
    checkoutData.appliedPromo = cartData.appliedPromo;
}

// Initialize step navigation
function initializeSteps() {
    updateStepIndicator();
}

// Update step indicator
function updateStepIndicator() {
    const steps = document.querySelectorAll('.step');
    const stepContents = document.querySelectorAll('.checkout-step');

    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        if (stepNumber <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });

    stepContents.forEach((content, index) => {
        const stepNumber = index + 1;
        if (stepNumber === currentStep) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });
}

// Initialize shipping form
function initializeShippingForm() {
    const shippingForm = document.getElementById('shippingForm');
    if (!shippingForm) return;

    // Pre-fill with user data if available
    const currentUser = getCurrentUser();
    if (currentUser) {
        const firstNameInput = document.getElementById('firstName');
        const lastNameInput = document.getElementById('lastName');
        const emailInput = document.getElementById('email');

        if (firstNameInput && currentUser.name) {
            const nameParts = currentUser.name.split(' ');
            firstNameInput.value = nameParts[0] || '';
            if (lastNameInput && nameParts.length > 1) {
                lastNameInput.value = nameParts.slice(1).join(' ');
            }
        }

        if (emailInput && currentUser.email) {
            emailInput.value = currentUser.email;
        }
    }

    // Shipping method change handler
    const shippingMethods = document.querySelectorAll('input[name="shipping"]');
    shippingMethods.forEach(method => {
        method.addEventListener('change', function() {
            updateShippingCost(this.value);
        });
    });

    // Form submission
    shippingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateShippingForm()) {
            saveShippingData();
            goToStep(2);
        }
    });
}

// Validate shipping form
function validateShippingForm() {
    const requiredFields = [
        'firstName', 'lastName', 'email', 'phone', 
        'address', 'city', 'state', 'zipCode'
    ];

    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            showFieldError(fieldId, 'This field is required');
            isValid = false;
        }
    });

    // Email validation
    const emailField = document.getElementById('email');
    if (emailField && emailField.value && !validateEmail(emailField.value)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }

    return isValid;
}

// Save shipping data
function saveShippingData() {
    const formData = new FormData(document.getElementById('shippingForm'));
    const shippingMethod = document.querySelector('input[name="shipping"]:checked').value;
    
    checkoutData.shipping = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        zipCode: formData.get('zipCode'),
        method: shippingMethod
    };
}

// Update shipping cost based on selected method
function updateShippingCost(method) {
    const shippingCosts = {
        'standard': 0,
        'express': 9.99,
        'overnight': 19.99
    };

    const newShippingCost = shippingCosts[method] || 0;
    
    // Update totals
    checkoutData.totals.shipping = newShippingCost;
    checkoutData.totals.total = checkoutData.totals.subtotal + 
                                newShippingCost + 
                                checkoutData.totals.tax - 
                                (checkoutData.totals.discount || 0);

    // Update display
    updateOrderSummary();
}

// Initialize payment methods
function initializePaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const paymentForms = document.querySelectorAll('.payment-form');

    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            const methodType = this.dataset.method;
            
            // Update active payment method
            paymentMethods.forEach(m => m.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding form
            paymentForms.forEach(form => {
                form.classList.remove('active');
                if (form.dataset.form === methodType) {
                    form.classList.add('active');
                }
            });
        });
    });

    // Initialize payment forms
    initializeCardForm();
    initializePayPalForm();
    initializeUPIForm();
    initializeBackButtons();
}

// Initialize card payment form
function initializeCardForm() {
    const cardForm = document.getElementById('paymentForm');
    if (!cardForm) return;

    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            let value = this.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            this.value = formattedValue;
        });
    }

    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }

    // CVV validation
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '').substring(0, 4);
        });
    }

    // Form submission
    cardForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateCardForm()) {
            savePaymentData('card');
            goToStep(3);
        }
    });
}

// Validate card form
function validateCardForm() {
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const cardName = document.getElementById('cardName').value.trim();
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;

    let isValid = true;

    if (!cardNumber || cardNumber.length < 13) {
        showFieldError('cardNumber', 'Please enter a valid card number');
        isValid = false;
    }

    if (!cardName) {
        showFieldError('cardName', 'Please enter the name on card');
        isValid = false;
    }

    if (!expiry || !/^\d{2}\/\d{2}$/.test(expiry)) {
        showFieldError('expiry', 'Please enter a valid expiry date (MM/YY)');
        isValid = false;
    }

    if (!cvv || cvv.length < 3) {
        showFieldError('cvv', 'Please enter a valid CVV');
        isValid = false;
    }

    return isValid;
}

// Initialize PayPal form
function initializePayPalForm() {
    const paypalBtn = document.getElementById('paypalBtn');
    if (!paypalBtn) return;

    paypalBtn.addEventListener('click', function() {
        // Simulate PayPal redirect
        showNotification('Redirecting to PayPal...', 'info');
        
        setTimeout(() => {
            savePaymentData('paypal');
            goToStep(3);
        }, 2000);
    });
}

// Initialize UPI form
function initializeUPIForm() {
    const upiBtn = document.getElementById('upiBtn');
    const upiButtons = document.querySelectorAll('.upi-btn');
    
    if (upiBtn) {
        upiBtn.addEventListener('click', function() {
            const upiId = document.getElementById('upiId').value.trim();
            
            if (!upiId) {
                showFieldError('upiId', 'Please enter your UPI ID');
                return;
            }

            if (!validateUPIId(upiId)) {
                showFieldError('upiId', 'Please enter a valid UPI ID');
                return;
            }

            savePaymentData('upi');
            goToStep(3);
        });
    }

    upiButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.textContent.trim();
            showNotification(`Opening ${provider}...`, 'info');
            
            setTimeout(() => {
                savePaymentData('upi', provider);
                goToStep(3);
            }, 1500);
        });
    });
}

// Validate UPI ID
function validateUPIId(upiId) {
    const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
    return upiRegex.test(upiId);
}

// Initialize back buttons
function initializeBackButtons() {
    const backButtons = document.querySelectorAll('[id^="backTo"]');
    
    backButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (currentStep > 1) {
                goToStep(currentStep - 1);
            }
        });
    });
}

// Save payment data
function savePaymentData(method, provider = null) {
    checkoutData.payment = {
        method,
        provider
    };

    if (method === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        checkoutData.payment.cardLast4 = cardNumber.slice(-4);
        checkoutData.payment.cardName = document.getElementById('cardName').value;
    } else if (method === 'upi') {
        const upiId = document.getElementById('upiId')?.value;
        if (upiId) {
            checkoutData.payment.upiId = upiId;
        }
        if (provider) {
            checkoutData.payment.provider = provider;
        }
    }
}

// Initialize order review
function initializeOrderReview() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const editButtons = document.querySelectorAll('.edit-btn');

    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', function() {
            placeOrder();
        });
    }

    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const editType = this.dataset.edit;
            if (editType === 'shipping') {
                goToStep(1);
            } else if (editType === 'payment') {
                goToStep(2);
            }
        });
    });
}

// Go to specific step
function goToStep(step) {
    currentStep = step;
    updateStepIndicator();
    
    if (step === 3) {
        updateOrderReview();
    }
}

// Update order review
function updateOrderReview() {
    // Update shipping review
    const shippingReview = document.getElementById('reviewShipping');
    if (shippingReview && checkoutData.shipping) {
        const shipping = checkoutData.shipping;
        shippingReview.innerHTML = `
            <p><strong>${shipping.firstName} ${shipping.lastName}</strong></p>
            <p>${shipping.address}</p>
            <p>${shipping.city}, ${shipping.state} ${shipping.zipCode}</p>
            <p>Phone: ${shipping.phone}</p>
            <p>Email: ${shipping.email}</p>
            <p>Shipping: ${getShippingMethodName(shipping.method)}</p>
        `;
    }

    // Update payment review
    const paymentReview = document.getElementById('reviewPayment');
    if (paymentReview && checkoutData.payment) {
        const payment = checkoutData.payment;
        let paymentText = '';
        
        switch (payment.method) {
            case 'card':
                paymentText = `Credit/Debit Card ending in ${payment.cardLast4}`;
                break;
            case 'paypal':
                paymentText = 'PayPal';
                break;
            case 'upi':
                paymentText = payment.provider ? payment.provider : `UPI (${payment.upiId})`;
                break;
        }
        
        paymentReview.innerHTML = `<p>${paymentText}</p>`;
    }

    // Update items review
    const itemsReview = document.getElementById('reviewItems');
    if (itemsReview && checkoutData.items) {
        itemsReview.innerHTML = checkoutData.items.map(item => `
            <div class="review-item">
                <img src="${item.product.image}" alt="${item.product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1; margin-left: 1rem;">
                    <h4>${item.product.name}</h4>
                    <p>Size: ${item.size}, Color: ${item.color}</p>
                    <p>Quantity: ${item.quantity}</p>
                </div>
                <div style="text-align: right;">
                    <p><strong>${formatPrice(item.itemTotal)}</strong></p>
                </div>
            </div>
        `).join('');
    }
}

// Get shipping method name
function getShippingMethodName(method) {
    const methods = {
        'standard': 'Standard Shipping (5-7 days)',
        'express': 'Express Shipping (2-3 days)',
        'overnight': 'Overnight Shipping (Next day)'
    };
    return methods[method] || 'Standard Shipping';
}

// Render order summary
function renderOrderSummary() {
    updateOrderSummary();
    renderCheckoutItems();
}

// Update order summary
function updateOrderSummary() {
    const elements = {
        subtotal: document.getElementById('checkoutSubtotal'),
        shipping: document.getElementById('checkoutShipping'),
        tax: document.getElementById('checkoutTax'),
        total: document.getElementById('checkoutTotal')
    };

    if (elements.subtotal) elements.subtotal.textContent = formatPrice(checkoutData.totals.subtotal);
    if (elements.shipping) {
        elements.shipping.textContent = checkoutData.totals.shipping === 0 ? 'Free' : formatPrice(checkoutData.totals.shipping);
    }
    if (elements.tax) elements.tax.textContent = formatPrice(checkoutData.totals.tax);
    if (elements.total) elements.total.textContent = formatPrice(checkoutData.totals.total);
}

// Render checkout items
function renderCheckoutItems() {
    const itemsContainer = document.getElementById('checkoutItems');
    if (!itemsContainer) return;

    itemsContainer.innerHTML = checkoutData.items.map(item => `
        <div class="checkout-item">
            <img src="${item.product.image}" alt="${item.product.name}" loading="lazy">
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.product.name}</div>
                <div class="checkout-item-details">
                    ${item.size ? `Size: ${item.size}` : ''} 
                    ${item.size && item.color ? ', ' : ''}
                    ${item.color ? `Color: ${item.color}` : ''}
                </div>
                <div class="checkout-item-details">Qty: ${item.quantity}</div>
                <div class="checkout-item-price">${formatPrice(item.itemTotal)}</div>
            </div>
        </div>
    `).join('');
}

// Place order
function placeOrder() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if (!placeOrderBtn) return;

    // Disable button and show loading
    placeOrderBtn.disabled = true;
    placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    // Simulate order processing
    setTimeout(() => {
        const orderId = generateOrderId();
        const order = {
            id: orderId,
            userId: getCurrentUser().id,
            items: checkoutData.items,
            shipping: checkoutData.shipping,
            payment: checkoutData.payment,
            totals: checkoutData.totals,
            status: 'confirmed',
            orderDate: new Date().toISOString(),
            estimatedDelivery: getEstimatedDelivery()
        };

        // Save order
        saveOrder(order);

        // Clear cart and promo code
        clearCart();
        localStorage.removeItem('appliedPromo');

        // Show confirmation modal
        showOrderConfirmation(order);

        // Re-enable button
        placeOrderBtn.disabled = false;
        placeOrderBtn.innerHTML = 'Place Order';
    }, 3000);
}

// Generate order ID
function generateOrderId() {
    return 'ORD-' + Date.now().toString().slice(-6);
}

// Get estimated delivery date
function getEstimatedDelivery() {
    const shippingMethod = checkoutData.shipping.method;
    const days = {
        'standard': 7,
        'express': 3,
        'overnight': 1
    };
    
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + (days[shippingMethod] || 7));
    
    return deliveryDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Save order
function saveOrder(order) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Update user's order history
    const currentUser = getCurrentUser();
    if (currentUser) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex > -1) {
            if (!users[userIndex].orders) {
                users[userIndex].orders = [];
            }
            users[userIndex].orders.unshift(order.id);
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
}

// Show order confirmation
function showOrderConfirmation(order) {
    const modal = document.getElementById('confirmationModal');
    const orderNumber = document.getElementById('orderNumber');
    const estimatedDelivery = document.getElementById('estimatedDelivery');

    if (orderNumber) orderNumber.textContent = order.id;
    if (estimatedDelivery) estimatedDelivery.textContent = order.estimatedDelivery;

    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Field error helper
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    // Remove existing error
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }

    // Add error message
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.style.color = '#e53e3e';
    errorElement.style.fontSize = '0.8rem';
    errorElement.style.marginTop = '0.25rem';
    errorElement.style.display = 'block';
    errorElement.textContent = message;

    field.parentElement.appendChild(errorElement);
    field.style.borderColor = '#e53e3e';

    // Remove error on focus
    field.addEventListener('focus', function() {
        if (errorElement.parentElement) {
            errorElement.remove();
        }
        field.style.borderColor = '#e2e8f0';
    }, { once: true });
}

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    // Close confirmation modal handlers
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});