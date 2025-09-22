// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

let currentUser = null;

function initializeDashboard() {
    // Check if user is logged in
    currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login to access your dashboard.', 'error');
        window.location.href = 'login.html';
        return;
    }

    initializeUserProfile();
    initializeSidebarNavigation();
    initializeDashboardSections();
    loadDashboardData();
    showSection('overview');
}

// Initialize user profile display
function initializeUserProfile() {
    const userNameElement = document.getElementById('userName');
    const userEmailElement = document.getElementById('userEmail');

    if (userNameElement) userNameElement.textContent = currentUser.name;
    if (userEmailElement) userEmailElement.textContent = currentUser.email;
}

// Initialize sidebar navigation
function initializeSidebarNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const logoutBtn = document.getElementById('logoutBtn');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const section = this.dataset.section;
            if (section) {
                showSection(section);
                
                // Update active state
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                logout();
            }
        });
    }
}

// Show specific dashboard section
function showSection(sectionName) {
    const sections = document.querySelectorAll('.dashboard-section');
    
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Load section-specific data
        switch (sectionName) {
            case 'overview':
                loadOverviewData();
                break;
            case 'orders':
                loadOrdersData();
                break;
            case 'wishlist':
                loadWishlistData();
                break;
            case 'profile':
                loadProfileData();
                break;
            case 'addresses':
                loadAddressesData();
                break;
            case 'payments':
                loadPaymentMethodsData();
                break;
        }
    }
}

// Initialize dashboard sections
function initializeDashboardSections() {
    initializeProfileForms();
    initializeAddressModal();
    initializeOrderFilters();
}

// Load dashboard data
function loadDashboardData() {
    loadOverviewData();
}

// Load overview data
function loadOverviewData() {
    const orders = getUserOrders();
    const wishlist = getWishlist();
    const totalSpent = calculateTotalSpent(orders);

    // Update stats
    const totalOrdersElement = document.getElementById('totalOrders');
    const wishlistCountElement = document.getElementById('wishlistCount');
    const totalSpentElement = document.getElementById('totalSpent');

    if (totalOrdersElement) totalOrdersElement.textContent = orders.length;
    if (wishlistCountElement) wishlistCountElement.textContent = wishlist.length;
    if (totalSpentElement) totalSpentElement.textContent = formatPrice(totalSpent);

    // Load recent orders
    loadRecentOrders();
}

// Load recent orders
function loadRecentOrders() {
    const recentOrdersContainer = document.getElementById('recentOrders');
    if (!recentOrdersContainer) return;

    const orders = getUserOrders().slice(0, 3); // Show last 3 orders

    if (orders.length === 0) {
        recentOrdersContainer.innerHTML = `
            <div class="no-orders">
                <p>No orders yet. <a href="shop.html">Start shopping!</a></p>
            </div>
        `;
        return;
    }

    recentOrdersContainer.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-info">
                <h4>Order #${order.id}</h4>
                <div class="order-meta">
                    <span>${formatDate(order.orderDate)}</span>
                    <span>${order.items.length} item${order.items.length !== 1 ? 's' : ''}</span>
                    <span>${formatPrice(order.totals.total)}</span>
                </div>
            </div>
            <span class="order-status status-${order.status}">${order.status}</span>
        </div>
    `).join('');
}

// Load orders data
function loadOrdersData() {
    const ordersContainer = document.getElementById('ordersList');
    if (!ordersContainer) return;

    const orders = getUserOrders();
    const filterValue = document.getElementById('orderFilter')?.value || 'all';
    
    let filteredOrders = orders;
    if (filterValue !== 'all') {
        filteredOrders = orders.filter(order => order.status === filterValue);
    }

    if (filteredOrders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="no-orders">
                <i class="fas fa-box"></i>
                <h3>No orders found</h3>
                <p>You haven't placed any orders yet.</p>
                <a href="shop.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        return;
    }

    ordersContainer.innerHTML = filteredOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-info">
                    <h3>Order #${order.id}</h3>
                    <p>Placed on ${formatDate(order.orderDate)}</p>
                </div>
                <span class="order-status status-${order.status}">${order.status}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item-row">
                        <img src="${item.product.image}" alt="${item.product.name}" class="order-item-image">
                        <div class="order-item-details">
                            <div class="order-item-name">${item.product.name}</div>
                            <div class="order-item-meta">
                                ${item.size ? `Size: ${item.size}` : ''} 
                                ${item.size && item.color ? ', ' : ''}
                                ${item.color ? `Color: ${item.color}` : ''} 
                                | Qty: ${item.quantity}
                            </div>
                        </div>
                        <div class="order-item-price">${formatPrice(item.itemTotal)}</div>
                    </div>
                `).join('')}
            </div>
            <div class="order-total">Total: ${formatPrice(order.totals.total)}</div>
            <div class="order-actions">
                ${order.status === 'delivered' ? '<button class="btn btn-secondary">Reorder</button>' : ''}
                ${order.status === 'confirmed' || order.status === 'shipped' ? '<button class="btn btn-secondary">Track Order</button>' : ''}
                <button class="btn btn-secondary">View Details</button>
            </div>
        </div>
    `).join('');
}

// Load wishlist data
function loadWishlistData() {
    const wishlistContainer = document.getElementById('wishlistItems');
    const emptyWishlist = document.getElementById('emptyWishlist');
    
    if (!wishlistContainer || !emptyWishlist) return;

    const wishlist = getWishlist();
    
    if (wishlist.length === 0) {
        wishlistContainer.style.display = 'none';
        emptyWishlist.style.display = 'block';
        return;
    }

    wishlistContainer.style.display = 'grid';
    emptyWishlist.style.display = 'none';

    const wishlistProducts = wishlist.map(id => getProductById(id)).filter(Boolean);

    wishlistContainer.innerHTML = wishlistProducts.map(product => `
        <div class="wishlist-item">
            <div class="wishlist-item-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="wishlist-item-info">
                <h3 class="wishlist-item-name">${product.name}</h3>
                <div class="wishlist-item-price">${formatPrice(product.price)}</div>
                <div class="wishlist-actions">
                    <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}', 1, '${product.sizes[0] || ''}', '${product.colors[0] || ''}')">
                        Add to Cart
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="viewProduct('${product.id}')">
                        View
                    </button>
                </div>
            </div>
            <button class="remove-wishlist" onclick="removeFromWishlist('${product.id}')">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

// Load profile data
function loadProfileData() {
    if (!currentUser) return;

    const profileFields = {
        'profileFirstName': currentUser.name ? currentUser.name.split(' ')[0] : '',
        'profileLastName': currentUser.name ? currentUser.name.split(' ').slice(1).join(' ') : '',
        'profileEmail': currentUser.email || '',
        'profilePhone': currentUser.phone || '',
        'profileBirthdate': currentUser.birthdate || ''
    };

    Object.entries(profileFields).forEach(([fieldId, value]) => {
        const field = document.getElementById(fieldId);
        if (field) field.value = value;
    });
}

// Initialize profile forms
function initializeProfileForms() {
    const profileForm = document.getElementById('profileForm');
    const passwordForm = document.getElementById('passwordForm');

    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateProfile();
        });
    }

    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            changePassword();
        });
    }
}

// Update profile
function updateProfile() {
    const formData = new FormData(document.getElementById('profileForm'));
    
    const updatedUser = {
        ...currentUser,
        name: `${formData.get('profileFirstName')} ${formData.get('profileLastName')}`.trim(),
        email: formData.get('profileEmail'),
        phone: formData.get('profilePhone'),
        birthdate: formData.get('profileBirthdate')
    };

    // Update in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex > -1) {
        users[userIndex] = { ...users[userIndex], ...updatedUser };
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Update current user
    saveUser(updatedUser);
    currentUser = updatedUser;

    // Update UI
    initializeUserProfile();
    
    showNotification('Profile updated successfully!', 'success');
}

// Change password
function changePassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    // Validate current password (in real app, this would be verified server-side)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.id === currentUser.id);
    
    if (!user || user.password !== currentPassword) {
        showNotification('Current password is incorrect.', 'error');
        return;
    }

    if (!validatePassword(newPassword)) {
        showNotification('New password must be at least 8 characters with uppercase, lowercase, and number.', 'error');
        return;
    }

    if (newPassword !== confirmNewPassword) {
        showNotification('New passwords do not match.', 'error');
        return;
    }

    // Update password
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex > -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Clear form
    document.getElementById('passwordForm').reset();
    
    showNotification('Password changed successfully!', 'success');
}

// Load addresses data
function loadAddressesData() {
    const addressesContainer = document.getElementById('addressesList');
    if (!addressesContainer) return;

    const addresses = currentUser.addresses || [];

    if (addresses.length === 0) {
        addressesContainer.innerHTML = `
            <div class="no-addresses">
                <i class="fas fa-map-marker-alt"></i>
                <h3>No addresses saved</h3>
                <p>Add an address for faster checkout.</p>
            </div>
        `;
        return;
    }

    addressesContainer.innerHTML = addresses.map((address, index) => `
        <div class="address-card">
            <div class="address-type">${address.type}</div>
            <div class="address-details">
                <strong>${address.firstName} ${address.lastName}</strong><br>
                ${address.street}<br>
                ${address.city}, ${address.state} ${address.zip}
            </div>
            <div class="address-actions">
                <button class="btn btn-secondary btn-sm" onclick="editAddress(${index})">Edit</button>
                <button class="btn btn-secondary btn-sm" onclick="deleteAddress(${index})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Initialize address modal
function initializeAddressModal() {
    const addAddressBtn = document.getElementById('addAddressBtn');
    const addressModal = document.getElementById('addressModal');
    const addressForm = document.getElementById('addressForm');
    const cancelAddressBtn = document.getElementById('cancelAddress');

    if (addAddressBtn) {
        addAddressBtn.addEventListener('click', function() {
            openModal('addressModal');
        });
    }

    if (cancelAddressBtn) {
        cancelAddressBtn.addEventListener('click', function() {
            closeModal('addressModal');
        });
    }

    if (addressForm) {
        addressForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveAddress();
        });
    }
}

// Save address
function saveAddress() {
    const formData = new FormData(document.getElementById('addressForm'));
    
    const newAddress = {
        type: formData.get('addressType'),
        firstName: formData.get('addressFirstName'),
        lastName: formData.get('addressLastName'),
        street: formData.get('addressStreet'),
        city: formData.get('addressCity'),
        state: formData.get('addressState'),
        zip: formData.get('addressZip')
    };

    // Add to user's addresses
    if (!currentUser.addresses) {
        currentUser.addresses = [];
    }
    currentUser.addresses.push(newAddress);

    // Update in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex > -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Update current user
    saveUser(currentUser);

    // Close modal and refresh addresses
    closeModal('addressModal');
    document.getElementById('addressForm').reset();
    loadAddressesData();
    
    showNotification('Address added successfully!', 'success');
}

// Delete address
function deleteAddress(index) {
    if (confirm('Are you sure you want to delete this address?')) {
        currentUser.addresses.splice(index, 1);
        
        // Update in localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex > -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('users', JSON.stringify(users));
        }

        saveUser(currentUser);
        loadAddressesData();
        showNotification('Address deleted.', 'info');
    }
}

// Load payment methods data
function loadPaymentMethodsData() {
    const paymentMethodsContainer = document.getElementById('paymentMethodsList');
    if (!paymentMethodsContainer) return;

    const paymentMethods = currentUser.paymentMethods || [];

    if (paymentMethods.length === 0) {
        paymentMethodsContainer.innerHTML = `
            <div class="no-payment-methods">
                <i class="fas fa-credit-card"></i>
                <h3>No payment methods saved</h3>
                <p>Add a payment method for faster checkout.</p>
            </div>
        `;
        return;
    }

    paymentMethodsContainer.innerHTML = paymentMethods.map((method, index) => `
        <div class="payment-card">
            <div class="card-icon">
                <i class="fas fa-credit-card"></i>
            </div>
            <div class="card-details">
                <div class="card-number">**** **** **** ${method.last4}</div>
                <div class="card-meta">${method.brand} • Expires ${method.expiry}</div>
            </div>
            <div class="card-actions">
                <button class="btn btn-secondary btn-sm" onclick="deletePaymentMethod(${index})">Remove</button>
            </div>
        </div>
    `).join('');
}

// Initialize order filters
function initializeOrderFilters() {
    const orderFilter = document.getElementById('orderFilter');
    if (orderFilter) {
        orderFilter.addEventListener('change', function() {
            loadOrdersData();
        });
    }
}

// Helper functions
function getUserOrders() {
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    return allOrders.filter(order => order.userId === currentUser.id);
}

function calculateTotalSpent(orders) {
    return orders.reduce((total, order) => total + (order.totals?.total || 0), 0);
}

function removeFromWishlist(productId) {
    const wishlist = getWishlist();
    const updatedWishlist = wishlist.filter(id => id !== productId);
    saveWishlist(updatedWishlist);
    loadWishlistData();
    showNotification('Removed from wishlist!', 'info');
}

function viewProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Handle view all orders link
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-all-orders')) {
        e.preventDefault();
        const section = e.target.dataset.section;
        if (section) {
            showSection(section);
            
            // Update active nav item
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(nav => nav.classList.remove('active'));
            const targetNav = document.querySelector(`[data-section="${section}"]`);
            if (targetNav) {
                targetNav.classList.add('active');
            }
        }
    }
});