// Booking form
const booking = document.querySelector('#booking');
const message = document.querySelector('#message');

booking.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!booking.checkValidity()) {
        message.textContent = 'Please complete all required fields before submitting.';
        booking.reportValidity();
        return;
    }

    message.textContent = 'Nothing was sent and nothing was booked: this page cannot take bookings yet.';
});


// Price calculator
const service = document.querySelector('#service');
const repairs = document.querySelector('#repairs');
const total = document.querySelector('#total');

function showEstimate() {
    const count = Math.max(0, Math.floor(Number(repairs.value) || 0));

    total.textContent = 'EUR ' + (Number(service.value) + count * 5);
}

service.addEventListener('change', showEstimate);
repairs.addEventListener('input', showEstimate);

showEstimate();
