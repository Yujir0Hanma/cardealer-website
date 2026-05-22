document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Navbar Scroll Effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Colorblind Mode Toggle
    const colorblindToggle = document.getElementById('colorblindToggle');
    colorblindToggle.addEventListener('click', function() {
        document.body.classList.toggle('colorblind');
        localStorage.setItem('colorblindMode', document.body.classList.contains('colorblind') ? 'enabled' : 'disabled');
    });
    
    // Check for saved colorblind preference
    if (localStorage.getItem('colorblindMode') === 'enabled') {
        document.body.classList.add('colorblind');
    }
    
    // Loan Calculator
    const loanForm = document.getElementById('loanForm');
    if (loanForm) {
        loanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            calculateLoan();
        });
    }
    
    function calculateLoan() {
        const carPrice = parseFloat(document.getElementById('carPrice').value);
        const downPayment = parseFloat(document.getElementById('downPayment').value);
        const loanTerm = parseInt(document.getElementById('loanTerm').value);
        const interestRate = parseFloat(document.getElementById('interestRate').value) / 100;
        
        const loanAmount = carPrice - downPayment;
        const monthlyInterestRate = interestRate / 12;
        const numberOfPayments = loanTerm * 12;
        
        const monthlyPayment = (loanAmount * monthlyInterestRate) / 
                            (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments));
        
        const totalPayment = monthlyPayment * numberOfPayments;
        const totalInterest = totalPayment - loanAmount;
        
        document.getElementById('monthlyPayment').textContent = 'RM ' + monthlyPayment.toFixed(2);
        document.getElementById('totalInterest').textContent = 'RM ' + totalInterest.toFixed(2);
        document.getElementById('totalPayment').textContent = 'RM ' + totalPayment.toFixed(2);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});