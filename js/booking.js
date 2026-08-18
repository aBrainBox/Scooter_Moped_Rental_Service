/**
 * Booking Multi-step Form Logic
 */

let currentStep = 1;
const totalSteps = 7;

function selectScooter(element, name, rate) {
    // Remove selected from all
    document.querySelectorAll('.scooter-select-card').forEach(c => c.classList.remove('selected'));
    // Add selected
    element.classList.add('selected');
    
    // Set hidden inputs
    document.getElementById('b-scooter').value = name;
    document.getElementById('b-rate').value = rate;
}

document.addEventListener('DOMContentLoaded', () => {
    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');
    const footer = document.getElementById('booking-footer');
    const stepIndicator = document.getElementById('step-indicator');

    // Create dots (1 to 6, step 7 is confirmation)
    for(let i=1; i<=6; i++) {
        const dot = document.createElement('div');
        dot.className = 'step-dot' + (i === 1 ? ' active' : '');
        dot.id = 'dot-' + i;
        dot.textContent = i;
        stepIndicator.appendChild(dot);
    }

    function updateUI() {
        // Handle dots
        if (currentStep <= 6) {
            for(let i=1; i<=6; i++) {
                const dot = document.getElementById('dot-' + i);
                dot.className = 'step-dot';
                if (i < currentStep) dot.classList.add('completed');
                else if (i === currentStep) dot.classList.add('active');
            }
        } else {
            stepIndicator.style.display = 'none'; // hide on step 7
        }

        // Show proper step
        document.querySelectorAll('.booking-step').forEach(s => s.classList.remove('active'));
        document.getElementById('step-' + currentStep).classList.add('active');

        // Footer buttons
        btnPrev.disabled = currentStep === 1;
        
        if (currentStep === 6) {
            btnNext.textContent = 'Confirm Rental';
            populateReview();
        } else if (currentStep === 7) {
            footer.style.display = 'none';
        } else {
            btnNext.textContent = 'Continue';
        }
    }

    function populateReview() {
        const scooter = document.getElementById('b-scooter').value || 'Not selected';
        const date = document.getElementById('b-date').value;
        const time = document.getElementById('b-time').value;
        const duration = document.getElementById('b-duration').value;
        const rate = parseFloat(document.getElementById('b-rate').value) || 0;
        
        let fee = rate * parseFloat(duration || 0);
        if (duration == '8') fee = rate * 4; // cap logic
        
        const deposit = 100;
        const total = fee + deposit;

        document.getElementById('rev-scooter').textContent = scooter;
        document.getElementById('rev-datetime').textContent = `${date} at ${time}`;
        document.getElementById('rev-duration').textContent = `${duration} Hours`;
        document.getElementById('rev-fee').textContent = `$${fee.toFixed(2)}`;
        document.getElementById('rev-total').textContent = `$${total.toFixed(2)}`;
    }

    // Validation mock
    function validateStep() {
        if (currentStep === 1 && !document.getElementById('b-scooter').value) {
            alert('Please select a scooter');
            return false;
        }
        if (currentStep === 2 && !document.getElementById('b-date').value) {
            alert('Please select a date');
            return false;
        }
        if (currentStep === 3 && !document.getElementById('b-time').value) {
            alert('Please select a time');
            return false;
        }
        if (currentStep === 4 && !document.getElementById('b-duration').value) {
            alert('Please select a duration');
            return false;
        }
        if (currentStep === 5) {
            const email = document.getElementById('b-email').value;
            if(!email) {
                alert('Please fill out customer details');
                return false;
            }
        }
        if (currentStep === 6 && !document.getElementById('terms').checked) {
            alert('You must accept the terms');
            return false;
        }
        return true;
    }

    if(btnNext) {
        btnNext.addEventListener('click', () => {
            if (validateStep()) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateUI();
                }
            }
        });
    }

    if(btnPrev) {
        btnPrev.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateUI();
            }
        });
    }
});
