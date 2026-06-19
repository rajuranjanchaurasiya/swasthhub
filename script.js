// script.js - Basic Functionality for SwasthHub

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Login Modal
    const loginButtons = document.querySelectorAll('.btn-login, .show-login');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.querySelector('.close-modal');
    
    if (loginModal) {
        // Open modal
        loginButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                loginModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });
        
        // Close modal
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                loginModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
        
        // Close modal when clicking outside
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                loginModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Login type switching
        const loginOptions = document.querySelectorAll('.login-option-btn');
        loginOptions.forEach(option => {
            option.addEventListener('click', function() {
                loginOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // Registration Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    const registrationForms = document.querySelectorAll('.registration-form');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding form
            registrationForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === tabId + 'Form') {
                    form.classList.add('active');
                }
            });
        });
    });

    // Booking Tabs
    const bookingTabs = document.querySelectorAll('.booking-tab');
    const doctorLists = document.querySelectorAll('.doctors-list');
    
    if (bookingTabs.length > 0) {
        bookingTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update active tab
                bookingTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding list
                doctorLists.forEach(list => {
                    list.classList.remove('active');
                    if (list.id === tabId + 'Doctors') {
                        list.classList.add('active');
                    }
                });
            });
        });
    }

    // Booking Modal
    const bookButtons = document.querySelectorAll('.btn-book');
    const bookingModal = document.getElementById('bookingModal');
    const closeBookingModal = bookingModal ? bookingModal.querySelector('.close-modal') : null;
    
    if (bookButtons.length > 0 && bookingModal) {
        bookButtons.forEach(button => {
            button.addEventListener('click', function() {
                bookingModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });
        
        if (closeBookingModal) {
            closeBookingModal.addEventListener('click', function() {
                bookingModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
        
        bookingModal.addEventListener('click', function(e) {
            if (e.target === bookingModal) {
                bookingModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Cancel button
        const cancelBtn = bookingModal.querySelector('.cancel-btn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function() {
                bookingModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    }

    // Price Range Slider
    const feeRange = document.getElementById('feeRange');
    const currentFee = document.getElementById('currentFee');
    
    if (feeRange && currentFee) {
        feeRange.addEventListener('input', function() {
            currentFee.textContent = '₹' + this.value;
        });
    }

    // Password Strength Indicator
    const passwordInput = document.getElementById('pPassword');
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (passwordInput && strengthBars.length > 0) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            
            // Check password strength
            if (password.length >= 8) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            // Update strength bars
            strengthBars.forEach((bar, index) => {
                if (index < strength) {
                    bar.style.backgroundColor = strength >= 3 ? '#4CAF50' : strength === 2 ? '#FFC107' : '#F44336';
                } else {
                    bar.style.backgroundColor = '#e0e0e0';
                }
            });
            
            // Update text
            const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
            if (strengthText) {
                strengthText.textContent = strengthLabels[strength - 1] || 'Password strength';
                strengthText.style.color = strength >= 3 ? '#4CAF50' : strength === 2 ? '#FFC107' : '#F44336';
            }
        });
    }

    // Form Validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const inputs = this.querySelectorAll('input[required], select[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#f44336';
                } else {
                    input.style.borderColor = '#4CAF50';
                }
            });
            
            if (isValid) {
                // Show success message
                alert('Form submitted successfully! This is a demo project.');
                this.reset();
                
                // Reset password strength
                if (strengthBars.length > 0) {
                    strengthBars.forEach(bar => {
                        bar.style.backgroundColor = '#e0e0e0';
                    });
                }
                if (strengthText) {
                    strengthText.textContent = 'Password strength';
                    strengthText.style.color = '#757575';
                }
            } else {
                alert('Please fill in all required fields.');
            }
        });
    });

    // Emergency Button
    const emergencyButtons = document.querySelectorAll('.btn-emergency');
    emergencyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const confirmed = confirm('This will book an emergency appointment. Are you sure?');
            if (confirmed) {
                alert('Emergency booking requested! Connecting you to the nearest available doctor...');
                // In real implementation, this would redirect to emergency booking
            }
        });
    });

    // Doctor Availability Toggle
    const availabilityToggle = document.querySelector('.toggle-switch input');
    if (availabilityToggle) {
        availabilityToggle.addEventListener('change', function() {
            const status = this.checked ? 'online' : 'offline';
            alert(`Your status changed to: ${status.toUpperCase()}`);
            // In real implementation, this would update doctor status in backend
        });
    }

    // Demo data for statistics
    function updateStats() {
        const statCards = document.querySelectorAll('.stat-card h3');
        if (statCards.length > 0) {
            // Randomly update stats every 10 seconds (demo only)
            setInterval(() => {
                statCards.forEach(card => {
                    const current = parseInt(card.textContent.replace(/[^0-9]/g, ''));
                    const change = Math.floor(Math.random() * 10) - 3; // -3 to +6
                    const newValue = Math.max(0, current + change);
                    // card.textContent = card.textContent.replace(/\d+/, newValue);
                    card.textContent = Math.floor(newValue).toLocaleString('en-IN');
                });
            }, 10000);
        }
    }
    
    updateStats();

    // Add active class to current page in navigation
    const currentPage = window.location.pathname.split('/').pop();
    const navLinksAll = document.querySelectorAll('.nav-links a');
    
    navLinksAll.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
});