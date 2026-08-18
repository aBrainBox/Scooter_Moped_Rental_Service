/**
 * Dashboard Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Sidebar Tabs Logic
    const sidebarLinks = document.querySelectorAll('.nav-sidebar a[data-target]');
    const tabContents = document.querySelectorAll('.tab-content');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all links
            sidebarLinks.forEach(l => l.classList.remove('active'));
            // Add to clicked
            link.classList.add('active');

            // Hide all tabs
            tabContents.forEach(t => t.classList.remove('active'));
            
            // Show target
            const targetId = link.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Close sidebar on mobile after clicking
            if(window.innerWidth < 992) {
                document.getElementById('sidebar').classList.remove('show');
            }
        });
    });

    // Mobile Sidebar Toggle
    const openBtn = document.getElementById('open-sidebar');
    const closeBtn = document.getElementById('close-sidebar');
    const sidebar = document.getElementById('sidebar');

    if(openBtn && closeBtn && sidebar) {
        openBtn.addEventListener('click', () => sidebar.classList.add('show'));
        closeBtn.addEventListener('click', () => sidebar.classList.remove('show'));
    }

    // Extend Rental Mock Logic
    const extSelect = document.getElementById('ext-hours');
    const extNewTime = document.getElementById('ext-new-time');
    const extCost = document.getElementById('ext-cost');
    const btnConfirmExt = document.getElementById('btn-confirm-extend');

    if (extSelect) {
        extSelect.addEventListener('change', () => {
            const option = extSelect.options[extSelect.selectedIndex];
            const hours = parseInt(option.value);
            const price = option.getAttribute('data-price');
            
            extCost.textContent = `+$${price}.00`;
            
            // Mock time logic (base is 6:00 PM)
            let baseHour = 18; // 6 PM in 24h
            let newHour = baseHour + hours;
            let period = newHour >= 12 && newHour < 24 ? 'PM' : 'AM';
            let displayHour = newHour > 12 ? newHour - 12 : newHour;
            if(displayHour === 0) displayHour = 12;
            
            extNewTime.textContent = `${displayHour}:00 ${period}`;
        });
    }

    if (btnConfirmExt) {
        btnConfirmExt.addEventListener('click', () => {
            const option = extSelect.options[extSelect.selectedIndex];
            const price = option.getAttribute('data-price');
            
            alert(`Rental extended successfully! Your card will be charged $${price}.00.`);
            
            // Update UI mock
            document.getElementById('return-time').textContent = extNewTime.textContent;
            
            // Close modal (requires bootstrap JS loaded)
            const modalEl = document.getElementById('extendModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        });
    }
});
