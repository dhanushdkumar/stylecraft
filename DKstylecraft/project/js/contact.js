// Contact page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeContactPage();
});

function initializeContactPage() {
    initializeContactForm();
    initializeFAQ();
}

// Initialize contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            submitContactForm();
        }
    });

    // Real-time validation
    const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', function() {
                validateField(fieldId);
            });
        }
    });

    // Email validation
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError('email', 'Please enter a valid email address');
            }
        });
    }
}

// Validate contact form
function validateContactForm() {
    const requiredFields = [
        { id: 'firstName', message: 'First name is required' },
        { id: 'lastName', message: 'Last name is required' },
        { id: 'email', message: 'Email address is required' },
        { id: 'subject', message: 'Please select a subject' },
        { id: 'message', message: 'Message is required' }
    ];

    let isValid = true;
    
    // Clear previous errors
    clearFieldErrors();

    requiredFields.forEach(field => {
        const element = document.getElementById(field.id);
        if (!element || !element.value.trim()) {
            showFieldError(field.id, field.message);
            isValid = false;
        }
    });

    // Email validation
    const emailField = document.getElementById('email');
    if (emailField && emailField.value && !validateEmail(emailField.value)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Message length validation
    const messageField = document.getElementById('message');
    if (messageField && messageField.value.trim().length < 10) {
        showFieldError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }

    return isValid;
}

// Validate individual field
function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    const value = field.value.trim();
    
    // Remove existing error
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
        field.style.borderColor = '#e2e8f0';
    }

    // Validate based on field type
    switch (fieldId) {
        case 'firstName':
        case 'lastName':
            if (!value) {
                showFieldError(fieldId, 'This field is required');
                return false;
            }
            break;
        case 'email':
            if (!value) {
                showFieldError(fieldId, 'Email address is required');
                return false;
            } else if (!validateEmail(value)) {
                showFieldError(fieldId, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'subject':
            if (!value) {
                showFieldError(fieldId, 'Please select a subject');
                return false;
            }
            break;
        case 'message':
            if (!value) {
                showFieldError(fieldId, 'Message is required');
                return false;
            } else if (value.length < 10) {
                showFieldError(fieldId, 'Message must be at least 10 characters long');
                return false;
            }
            break;
    }

    return true;
}

// Submit contact form
function submitContactForm() {
    const submitButton = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    // Simulate form submission
    setTimeout(() => {
        // Get form data
        const formData = new FormData(document.getElementById('contactForm'));
        const contactData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            timestamp: new Date().toISOString()
        };

        // Save to localStorage (in real app, this would be sent to server)
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts.push(contactData);
        localStorage.setItem('contacts', JSON.stringify(contacts));

        // Show success message
        showNotification('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');

        // Reset form
        document.getElementById('contactForm').reset();
        clearFieldErrors();

        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;

        // Send confirmation email (simulated)
        sendConfirmationEmail(contactData);

    }, 2000);
}

// Simulate sending confirmation email
function sendConfirmationEmail(contactData) {
    // In a real application, this would trigger an email service
    console.log('Confirmation email sent to:', contactData.email);
    
    // Show additional notification
    setTimeout(() => {
        showNotification('Confirmation email sent to ' + contactData.email, 'info');
    }, 3000);
}

// Initialize FAQ functionality
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = this.querySelector('i');
            
            // Toggle active state
            const isActive = this.classList.contains('active');
            
            // Close all other FAQ items
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.parentElement.querySelector('.faq-answer').classList.remove('active');
                q.querySelector('i').style.transform = 'rotate(0deg)';
            });
            
            // Toggle current item
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
                icon.style.transform = 'rotate(45deg)';
            }
        });
    });
}

// Show field error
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
    errorElement.style.cssText = `
        color: #e53e3e;
        font-size: 0.8rem;
        margin-top: 0.25rem;
        display: block;
    `;
    errorElement.textContent = message;

    field.parentElement.appendChild(errorElement);
    field.style.borderColor = '#e53e3e';
}

// Clear field errors
function clearFieldErrors() {
    const errors = document.querySelectorAll('.field-error');
    errors.forEach(error => error.remove());
    
    const fields = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
    fields.forEach(field => {
        field.style.borderColor = '#e2e8f0';
    });
}

// Character counter for message field
document.addEventListener('DOMContentLoaded', function() {
    const messageField = document.getElementById('message');
    if (messageField) {
        // Add character counter
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = `
            text-align: right;
            font-size: 0.8rem;
            color: #718096;
            margin-top: 0.25rem;
        `;
        
        messageField.parentElement.appendChild(counter);
        
        // Update counter
        function updateCounter() {
            const length = messageField.value.length;
            const minLength = 10;
            const maxLength = 1000;
            
            counter.textContent = `${length}/${maxLength} characters`;
            
            if (length < minLength) {
                counter.style.color = '#e53e3e';
            } else if (length > maxLength * 0.9) {
                counter.style.color = '#d69e2e';
            } else {
                counter.style.color = '#718096';
            }
        }
        
        messageField.addEventListener('input', updateCounter);
        updateCounter();
        
        // Prevent exceeding max length
        messageField.addEventListener('input', function() {
            if (this.value.length > 1000) {
                this.value = this.value.substring(0, 1000);
                updateCounter();
            }
        });
    }
});

// Auto-resize textarea
document.addEventListener('DOMContentLoaded', function() {
    const messageField = document.getElementById('message');
    if (messageField) {
        messageField.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 200) + 'px';
        });
    }
});

// Form field focus effects
document.addEventListener('DOMContentLoaded', function() {
    const formFields = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
    
    formFields.forEach(field => {
        field.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        field.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});

// Subject-specific form behavior
document.addEventListener('DOMContentLoaded', function() {
    const subjectField = document.getElementById('subject');
    const messageField = document.getElementById('message');
    
    if (subjectField && messageField) {
        subjectField.addEventListener('change', function() {
            const subject = this.value;
            let placeholder = 'Please describe how we can help you...';
            
            switch (subject) {
                case 'order':
                    placeholder = 'Please provide your order number and describe the issue...';
                    break;
                case 'product':
                    placeholder = 'Please tell us which product you have a question about...';
                    break;
                case 'shipping':
                    placeholder = 'Please describe your shipping or return inquiry...';
                    break;
                case 'complaint':
                    placeholder = 'Please describe your concern in detail so we can address it properly...';
                    break;
                case 'other':
                    placeholder = 'Please describe your inquiry...';
                    break;
            }
            
            messageField.placeholder = placeholder;
        });
    }
});