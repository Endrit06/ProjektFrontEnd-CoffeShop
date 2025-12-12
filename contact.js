// Contact form validation JavaScript

// Validate email format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone format (optional, but if provided should be valid)
function validatePhone(phone) {
    if (!phone) return true; // Phone is optional
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Clear all error messages
function clearContactErrors() {
    const errorElements = document.querySelectorAll('#contactForm .error-message');
    errorElements.forEach(el => el.textContent = '');
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    clearContactErrors();
    document.getElementById('contactSuccess').textContent = '';
    
    // Validate name
    if (!name) {
        document.getElementById('contactNameError').textContent = 'Name is required';
        isValid = false;
    } else if (name.length < 2) {
        document.getElementById('contactNameError').textContent = 'Name must be at least 2 characters';
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        document.getElementById('contactEmailError').textContent = 'Email is required';
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('contactEmailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Validate phone (optional)
    if (phone && !validatePhone(phone)) {
        document.getElementById('contactPhoneError').textContent = 'Please enter a valid phone number';
        isValid = false;
    }
    
    // Validate subject
    if (!subject) {
        document.getElementById('contactSubjectError').textContent = 'Subject is required';
        isValid = false;
    } else if (subject.length < 3) {
        document.getElementById('contactSubjectError').textContent = 'Subject must be at least 3 characters';
        isValid = false;
    }
    
    // Validate message
    if (!message) {
        document.getElementById('contactMessageError').textContent = 'Message is required';
        isValid = false;
    } else if (message.length < 10) {
        document.getElementById('contactMessageError').textContent = 'Message must be at least 10 characters';
        isValid = false;
    }
    
    if (!isValid) {
        return;
    }
    
    // If validation passes, show success message
    document.getElementById('contactSuccess').textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
    document.getElementById('contactSuccess').style.color = '#388E3C';
    document.getElementById('contactSuccess').style.fontSize = '1rem';
    document.getElementById('contactSuccess').style.marginTop = '15px';
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // Scroll to success message
    document.getElementById('contactSuccess').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Clear success message after 5 seconds
    setTimeout(() => {
        document.getElementById('contactSuccess').textContent = '';
    }, 5000);
}

