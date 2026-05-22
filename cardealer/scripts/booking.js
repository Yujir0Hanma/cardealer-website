document.addEventListener('DOMContentLoaded', function() {
    // Sample vehicle data (in production, this would come from an API)
    const vehicles = [
        {
            id: 'merc-s-class',
            name: 'Mercedes S-Class',
            price: 'RM 650,000',
            image: 'images/cars/mercede.jpeg',
            specs: [
                { icon: 'fas fa-tachometer-alt', text: '3.0L V6' },
                { icon: 'fas fa-cogs', text: 'Automatic' },
                { icon: 'fas fa-users', text: '5 Seats' }
            ]
        },
        {
            id: 'toyota-harrier',
            name: 'Toyota Harrier',
            price: 'RM 280,000',
            image: 'images/cars/toyota-harrier.jpg',
            specs: [
                { icon: 'fas fa-tachometer-alt', text: '2.5L Hybrid' },
                { icon: 'fas fa-cogs', text: 'Automatic' },
                { icon: 'fas fa-users', text: '5 Seats' }
            ]
        },
        {
            id: 'bmw-5-series',
            name: 'BMW 5 Series',
            price: 'RM 380,000',
            image: 'images/cars/bmw-5-series.jpg',
            specs: [
                { icon: 'fas fa-tachometer-alt', text: '2.0L Turbo' },
                { icon: 'fas fa-cogs', text: 'Automatic' },
                { icon: 'fas fa-users', text: '5 Seats' }
            ]
        }
    ];

    // DOM Elements
    const bookingForm = document.getElementById('bookingForm');
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.next-btn');
    const prevButtons = document.querySelectorAll('.prev-btn');
    const vehicleGrid = document.getElementById('vehicleOptions');
    const selectedVehicleDisplay = document.getElementById('selectedVehicleDisplay');
    const customerDetailsDisplay = document.getElementById('customerDetailsDisplay');
    const confirmationModal = document.getElementById('confirmationModal');
    const closeModal = document.querySelector('.close-modal');
    const printReceiptBtn = document.getElementById('printReceipt');
    const newBookingBtn = document.getElementById('newBooking');

    // Current step tracking
    let currentStep = 1;
    let selectedVehicle = null;

    // Initialize the form
    function initBookingForm() {
        // Populate vehicle options
        vehicles.forEach(vehicle => {
            const vehicleOption = document.createElement('div');
            vehicleOption.className = 'vehicle-option';
            vehicleOption.dataset.id = vehicle.id;
            
            vehicleOption.innerHTML = `
                <div class="vehicle-image" style="background-image: url('${vehicle.image}')"></div>
                <h4 class="vehicle-name">${vehicle.name}</h4>
                <div class="vehicle-price">${vehicle.price}</div>
                <div class="vehicle-specs">
                    ${vehicle.specs.map(spec => `
                        <span><i class="${spec.icon}"></i> ${spec.text}</span>
                    `).join('')}
                </div>
            `;
            
            vehicleOption.addEventListener('click', () => selectVehicle(vehicle));
            vehicleGrid.appendChild(vehicleOption);
        });
        
        // Set minimum pickup date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('pickupDate').min = tomorrow.toISOString().split('T')[0];
    }

    // Select vehicle handler
    function selectVehicle(vehicle) {
        selectedVehicle = vehicle;
        
        // Remove selected class from all options
        document.querySelectorAll('.vehicle-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        document.querySelector(`.vehicle-option[data-id="${vehicle.id}"]`).classList.add('selected');
    }

    // Navigation handlers
    function goToStep(step) {
        // Validate current step before proceeding
        if (step > currentStep) {
            if (!validateStep(currentStep)) {
                return;
            }
        }
        
        // Update current step
        currentStep = step;
        
        // Update UI
        updateStepDisplay();
    }

    function updateStepDisplay() {
        // Update steps indicator
        document.querySelectorAll('.step').forEach(step => {
            if (parseInt(step.dataset.step) <= currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Show current step form
        formSteps.forEach(step => {
            if (parseInt(step.dataset.step) === currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Update confirmation details if on last step
        if (currentStep === 3) {
            updateConfirmationDetails();
        }
    }

    function validateStep(step) {
        let isValid = true;
        
        if (step === 1) {
            if (!selectedVehicle) {
                alert('Please select a vehicle');
                isValid = false;
            }
        } else if (step === 2) {
            // Validate customer details
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const idNumber = document.getElementById('idNumber').value.trim();
            const pickupDate = document.getElementById('pickupDate').value;
            const pickupLocation = document.getElementById('pickupLocation').value;
            
            // Reset error messages
            document.querySelectorAll('.error-message').forEach(el => {
                el.style.display = 'none';
            });
            
            // Validate each field
            if (!fullName) {
                document.getElementById('nameError').textContent = 'Please enter your full name';
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            }
            
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email address';
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            }
            
            if (!phone) {
                document.getElementById('phoneError').textContent = 'Please enter your phone number';
                document.getElementById('phoneError').style.display = 'block';
                isValid = false;
            }
            
            if (!idNumber) {
                document.getElementById('idError').textContent = 'Please enter your ID/Passport number';
                document.getElementById('idError').style.display = 'block';
                isValid = false;
            }
            
            if (!pickupDate) {
                document.getElementById('dateError').textContent = 'Please select a pickup date';
                document.getElementById('dateError').style.display = 'block';
                isValid = false;
            }
            
            if (!pickupLocation) {
                document.getElementById('locationError').textContent = 'Please select a pickup location';
                document.getElementById('locationError').style.display = 'block';
                isValid = false;
            }
        }
        
        return isValid;
    }

    function updateConfirmationDetails() {
        // Vehicle details
        selectedVehicleDisplay.innerHTML = `
            <div class="detail-row">
                <span class="detail-label">Vehicle:</span>
                <span class="detail-value">${selectedVehicle.name}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Price:</span>
                <span class="detail-value">${selectedVehicle.price}</span>
            </div>
        `;
        
        // Customer details
        customerDetailsDisplay.innerHTML = `
            <div class="detail-row">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${document.getElementById('fullName').value}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${document.getElementById('email').value}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${document.getElementById('phone').value}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Pickup Date:</span>
                <span class="detail-value">${formatDate(document.getElementById('pickupDate').value)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Pickup Location:</span>
                <span class="detail-value">${document.getElementById('pickupLocation').options[document.getElementById('pickupLocation').selectedIndex].text}</span>
            </div>
        `;
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    function showConfirmation() {
        if (!document.getElementById('agreeTerms').checked) {
            document.getElementById('termsError').style.display = 'block';
            return;
        }
        
        document.getElementById('termsError').style.display = 'none';
        
        // Prepare confirmation message
        const confirmationMessage = `
            Your booking for the ${selectedVehicle.name} has been confirmed!
            <br><br>
            Pickup: ${formatDate(document.getElementById('pickupDate').value)} at 
            ${document.getElementById('pickupLocation').options[document.getElementById('pickupLocation').selectedIndex].text}
            <br><br>
            A confirmation has been sent to ${document.getElementById('email').value}
        `;
        
        document.getElementById('confirmationMessage').innerHTML = confirmationMessage;
        confirmationModal.style.display = 'flex';
    }

    // Event Listeners
    nextButtons.forEach(button => {
        button.addEventListener('click', () => goToStep(currentStep + 1));
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', () => goToStep(currentStep - 1));
    });

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showConfirmation();
    });

    closeModal.addEventListener('click', () => {
        confirmationModal.style.display = 'none';
    });

    printReceiptBtn.addEventListener('click', () => {
        window.print();
    });

    newBookingBtn.addEventListener('click', () => {
        confirmationModal.style.display = 'none';
        bookingForm.reset();
        selectedVehicle = null;
        document.querySelectorAll('.vehicle-option').forEach(option => {
            option.classList.remove('selected');
        });
        goToStep(1);
    });

    // Initialize the form
    initBookingForm();
});