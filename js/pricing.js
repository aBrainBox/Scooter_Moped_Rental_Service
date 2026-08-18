/**
 * Pricing Calculator Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const scooterSelect = document.getElementById('calc-scooter');
    const durationSelect = document.getElementById('calc-duration');
    
    const resFee = document.getElementById('res-fee');
    const resDeposit = document.getElementById('res-deposit');
    const resTotal = document.getElementById('res-total');

    function calculateEstimate() {
        if (!scooterSelect || !durationSelect) return;

        const selectedOption = scooterSelect.options[scooterSelect.selectedIndex];
        const ratePerHour = parseFloat(selectedOption.value);
        const deposit = parseFloat(selectedOption.getAttribute('data-deposit'));
        
        const hours = parseFloat(durationSelect.value);
        
        let rentalFee = ratePerHour * hours;
        
        // Simple logic: if 8 hours, cap at approx day rate (e.g., 4x hourly rate)
        if (hours === 8 || hours === 24) {
            rentalFee = ratePerHour * 4; // Mock daily cap logic
        }

        const total = rentalFee + deposit;

        // Update UI
        resFee.textContent = `$${rentalFee.toFixed(2)}`;
        resDeposit.textContent = `$${deposit.toFixed(2)}`;
        resTotal.textContent = `$${total.toFixed(2)}`;
    }

    if (scooterSelect && durationSelect) {
        scooterSelect.addEventListener('change', calculateEstimate);
        durationSelect.addEventListener('change', calculateEstimate);
        // Initial calculation
        calculateEstimate();
    }
});
