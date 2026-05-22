document.addEventListener('DOMContentLoaded', function() {
    // Get all filter elements
    const typeFilter = document.getElementById('vehicleTypeFilter');
    const priceFilter = document.getElementById('priceFilter');
    const seatsFilter = document.getElementById('seatsFilter');
    const resetBtn = document.getElementById('resetFilters');
    const carCards = document.querySelectorAll('.car-card');

    // Function to filter cars
    function filterCars() {
        const selectedType = typeFilter.value;
        const selectedPrice = priceFilter.value;
        const selectedSeats = seatsFilter.value;

        carCards.forEach(card => {
            const cardType = card.getAttribute('data-type');
            const cardPrice = parseInt(card.getAttribute('data-price'));
            const cardSeats = card.getAttribute('data-seats');
            
            // Check type filter
            const typeMatch = !selectedType || cardType === selectedType;
            
            // Check price filter
            let priceMatch = true;
            if (selectedPrice) {
                const [min, max] = selectedPrice.split('-').map(Number);
                priceMatch = cardPrice >= min && cardPrice <= max;
            }
            
            // Check seats filter
            const seatsMatch = !selectedSeats || cardSeats === selectedSeats;
            
            // Show/hide card based on filters
            if (typeMatch && priceMatch && seatsMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Event listeners for filters
    typeFilter.addEventListener('change', filterCars);
    priceFilter.addEventListener('change', filterCars);
    seatsFilter.addEventListener('change', filterCars);

    // Reset filters
    resetBtn.addEventListener('click', function() {
        typeFilter.value = '';
        priceFilter.value = '';
        seatsFilter.value = '';
        filterCars();
    });

    // Initialize filter
    filterCars();
});