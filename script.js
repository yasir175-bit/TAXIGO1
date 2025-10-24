// script.js

// Universal Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Services Page: Booking Form Handler ---
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const pickup = document.getElementById('pickup').value;
            const drop = document.getElementById('drop').value;
            const rideType = document.getElementById('rideType').value;
            const dateTime = document.getElementById('dateTime').value;

            if (pickup && drop && rideType && dateTime) {
                alert(`Booking Confirmed! 🚕\n\nDetails:\nPickup: ${pickup}\nDrop: ${drop}\nRide: ${rideType}\nTime: ${new Date(dateTime).toLocaleString()}`);
                bookingForm.reset();
            } else {
                alert('Please fill out all booking fields.');
            }
        });
    }

    // --- Login Page: Form Validation ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (!email || !password) {
                alert('Login failed: Both email and password fields are required.');
            } else {
                // Simulate successful login
                alert('Login Successful! Welcome to TaxiGo.');
                loginForm.reset();
            }
        });
    }
});