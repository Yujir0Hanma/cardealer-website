document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Active link highlighting
    const currentPage = location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Colorblind Mode Script
        document.getElementById('colorblindToggle').addEventListener('click', function() {
            document.body.classList.toggle('colorblind');
            
            // Save preference to localStorage
            if (document.body.classList.contains('colorblind')) {
                localStorage.setItem('colorblindMode', 'enabled');
                this.innerHTML = '<i class="fas fa-eye"></i><span>Normal Mode</span>';
            } else {
                localStorage.setItem('colorblindMode', 'disabled');
                this.innerHTML = '<i class="fas fa-eye"></i><span>Colorblind Mode</span>';
            }
        });

        // Check for saved preference on page load
        if (localStorage.getItem('colorblindMode') === 'enabled') {
            document.body.classList.add('colorblind');
            document.getElementById('colorblindToggle').innerHTML = '<i class="fas fa-eye"></i><span>Normal Mode</span>';
        }
});
    