document.addEventListener('DOMContentLoaded', function() {
    // Form elements
    const bookingForm = document.getElementById('bookingForm');
    
    // Set minimum date to today
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    const minDate = yyyy + '-' + mm + '-' + dd;
    document.getElementById('preferredDate').min = minDate;

    // Form validation
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.style.display = 'none';
        });
        
        let isValid = true;
        
        // Validate first name
        const firstName = document.getElementById('firstName');
        if (!firstName.value.trim()) {
            document.getElementById('firstNameError').style.display = 'block';
            isValid = false;
        }
        
        // Validate last name
        const lastName = document.getElementById('lastName');
        if (!lastName.value.trim()) {
            document.getElementById('lastNameError').style.display = 'block';
            isValid = false;
        }
        
        // Validate email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        }
        
        // Validate phone
        const phone = document.getElementById('phone');
        if (!phone.value.trim()) {
            document.getElementById('phoneError').style.display = 'block';
            isValid = false;
        }
        
        // Validate car model
        const carModel = document.getElementById('carModel');
        if (!carModel.value) {
            document.getElementById('carModelError').style.display = 'block';
            isValid = false;
        }
        
        // Validate preferred date
        const preferredDate = document.getElementById('preferredDate');
        if (!preferredDate.value) {
            document.getElementById('preferredDateError').style.display = 'block';
            isValid = false;
        }
        
        // Validate preferred time
        const preferredTime = document.getElementById('preferredTime');
        if (!preferredTime.value) {
            document.getElementById('preferredTimeError').style.display = 'block';
            isValid = false;
        }
        
        // Validate branch location
        const branchLocation = document.getElementById('branchLocation');
        if (!branchLocation.value) {
            document.getElementById('branchLocationError').style.display = 'block';
            isValid = false;
        }
        
        // If form is valid, submit it
        if (isValid) {
            // In a real application, you would send the data to a server here
            alert('Thank you for booking a test drive! We will contact you shortly to confirm your appointment.');
            bookingForm.reset();
        }
    });

    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
});