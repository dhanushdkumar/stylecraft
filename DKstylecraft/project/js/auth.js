// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeAuthPage();
});

function initializeAuthPage() {
    initializeTabs();
    initializeLoginForm();
    initializeSignupForm();
    initializePasswordStrength();
    initializeSocialLogin();
    
    // Check if user is already logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
        window.location.href = 'dashboard.html';
        return;
    }
}

// Tab functionality
function initializeTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabType = this.dataset.tab;
            
            // Remove active class from all tabs and forms
            tabs.forEach(t => t.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(tabType + 'Form').classList.add('active');
        });
    });
}

// Login form functionality
function initializeLoginForm() {
    const loginForm = document.getElementById('loginFormElement');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        // Validate inputs
        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        if (!password) {
            showNotification('Please enter your password.', 'error');
            return;
        }

        // Simulate login process
        showLoading('loginFormElement');
        
        setTimeout(() => {
            // Check stored users (in real app, this would be an API call)
            const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
            const user = storedUsers.find(u => u.email === email && u.password === password);

            if (user) {
                // Remove password from user object before storing
                const { password: _, ...userWithoutPassword } = user;
                saveUser(userWithoutPassword);
                
                showNotification('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    const returnUrl = getURLParameter('return') || 'dashboard.html';
                    window.location.href = returnUrl;
                }, 1500);
            } else {
                hideLoading();
                showNotification('Invalid email or password.', 'error');
            }
        }, 1000);
    });
}

// Signup form functionality
function initializeSignupForm() {
    const signupForm = document.getElementById('signupFormElement');
    if (!signupForm) return;

    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;

        // Validate inputs
        if (!name) {
            showNotification('Please enter your full name.', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        if (!validatePassword(password)) {
            showNotification('Password must be at least 8 characters with uppercase, lowercase, and number.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showNotification('Passwords do not match.', 'error');
            return;
        }

        if (!agreeTerms) {
            showNotification('Please agree to the Terms & Conditions.', 'error');
            return;
        }

        // Check if user already exists
        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        if (storedUsers.find(u => u.email === email)) {
            showNotification('An account with this email already exists.', 'error');
            return;
        }

        // Simulate signup process
        showLoading('signupFormElement');
        
        setTimeout(() => {
            // Create new user
            const newUser = {
                id: Date.now().toString(),
                name,
                email,
                password, // In real app, this would be hashed
                createdAt: new Date().toISOString(),
                orders: [],
                wishlist: [],
                addresses: [],
                paymentMethods: []
            };

            // Save to users array
            storedUsers.push(newUser);
            localStorage.setItem('users', JSON.stringify(storedUsers));

            // Log in the new user
            const { password: _, ...userWithoutPassword } = newUser;
            saveUser(userWithoutPassword);

            showNotification('Account created successfully! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }, 1000);
    });
}

// Password strength indicator
function initializePasswordStrength() {
    const passwordInput = document.getElementById('signupPassword');
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (!passwordInput || !strengthIndicator) return;

    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = getPasswordStrength(password);
        
        let color, text;
        switch (strength) {
            case 'Very Weak':
                color = '#e53e3e';
                text = 'Very Weak';
                break;
            case 'Weak':
                color = '#dd6b20';
                text = 'Weak';
                break;
            case 'Fair':
                color = '#d69e2e';
                text = 'Fair';
                break;
            case 'Good':
                color = '#38a169';
                text = 'Good';
                break;
            case 'Strong':
                color = '#25855a';
                text = 'Strong';
                break;
            default:
                color = '#a0aec0';
                text = '';
        }

        strengthIndicator.style.color = color;
        strengthIndicator.textContent = text ? `Password strength: ${text}` : '';
    });
}

// Social login simulation
function initializeSocialLogin() {
    const socialButtons = document.querySelectorAll('.btn-social');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const provider = this.classList.contains('btn-google') ? 'Google' : 'Facebook';
            
            showNotification(`${provider} login would be implemented here.`, 'info');
            
            // Simulate social login success
            setTimeout(() => {
                const mockUser = {
                    id: Date.now().toString(),
                    name: 'Demo User',
                    email: `demo@${provider.toLowerCase()}.com`,
                    provider: provider.toLowerCase(),
                    createdAt: new Date().toISOString(),
                    orders: [],
                    wishlist: [],
                    addresses: [],
                    paymentMethods: []
                };

                saveUser(mockUser);
                showNotification(`${provider} login successful! Redirecting...`, 'success');
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            }, 1000);
        });
    });
}

// Forgot password functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('forgot-password')) {
        e.preventDefault();
        
        const email = prompt('Enter your email address:');
        if (email && validateEmail(email)) {
            showNotification('Password reset link sent to your email.', 'success');
        } else if (email) {
            showNotification('Please enter a valid email address.', 'error');
        }
    }
});

// Form validation helpers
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
        errorElement.remove();
        field.style.borderColor = '#e2e8f0';
    }, { once: true });
}

function clearFieldErrors() {
    const errors = document.querySelectorAll('.field-error');
    errors.forEach(error => error.remove());
    
    const fields = document.querySelectorAll('input');
    fields.forEach(field => {
        field.style.borderColor = '#e2e8f0';
    });
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError(this.id, 'Please enter a valid email address');
            }
        });
    });

    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        if (input.id === 'signupPassword') {
            input.addEventListener('blur', function() {
                if (this.value && !validatePassword(this.value)) {
                    showFieldError(this.id, 'Password must be at least 8 characters with uppercase, lowercase, and number');
                }
            });
        }
    });

    // Confirm password validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const signupPasswordInput = document.getElementById('signupPassword');
    
    if (confirmPasswordInput && signupPasswordInput) {
        confirmPasswordInput.addEventListener('blur', function() {
            if (this.value && this.value !== signupPasswordInput.value) {
                showFieldError(this.id, 'Passwords do not match');
            }
        });
    }
});