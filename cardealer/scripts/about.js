// Loan Calculator Functionality
document.addEventListener('DOMContentLoaded', function() {
    const loanForm = document.getElementById('loanForm');
    if (loanForm) {
        loanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const price = parseFloat(document.getElementById('price').value);
            const interest = parseFloat(document.getElementById('interest').value) / 100 / 12;
            const years = parseInt(document.getElementById('years').value);
            const months = years * 12;

            if (price && interest && months) {
                const monthly = (price * interest) / (1 - Math.pow(1 + interest, -months));
                document.getElementById('monthlyPayment').textContent = monthly.toFixed(2);
                document.getElementById('result').style.display = 'block';
            }
        });
    }

    // Colorblind mode toggle
    const colorblindToggle = document.getElementById('colorblindToggle');
    if (colorblindToggle) {
        colorblindToggle.addEventListener('click', function() {
            document.body.classList.toggle('colorblind');
            
            if (document.body.classList.contains('colorblind')) {
                localStorage.setItem('colorblindMode', 'enabled');
                this.innerHTML = '<i class="fas fa-eye"></i><span>Normal Mode</span>';
            } else {
                localStorage.setItem('colorblindMode', 'disabled');
                this.innerHTML = '<i class="fas fa-eye"></i><span>Colorblind Mode</span>';
            }
        });

        // Check for saved preference
        if (localStorage.getItem('colorblindMode') === 'enabled') {
            document.body.classList.add('colorblind');
            colorblindToggle.innerHTML = '<i class="fas fa-eye"></i><span>Normal Mode</span>';
        }
    }
});