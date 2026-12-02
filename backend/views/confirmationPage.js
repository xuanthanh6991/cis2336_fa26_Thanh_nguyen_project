// confirmationPage.js
// Builds the page the user sees after the booking is saved.

const layout = require('./layout');

// booking - the saved booking (id, name, email, room, date, start, end, people)
function confirmationPage(booking) {
    const safe = layout.escapeHtml; // short name, used for every value the user typed

    const content = `
        <h1>Booking Confirmed</h1>
        <p class="success">Thank you, ${safe(booking.name)}! Your room is booked.</p>

        <div class="result-box">
            <h2>Booking #${safe(booking.id)}</h2>
            <p><strong>Room:</strong> ${safe(booking.room)}</p>
            <p><strong>Date:</strong> ${safe(booking.date)}</p>
            <p><strong>Time:</strong> ${safe(booking.start)} - ${safe(booking.end)}</p>
            <p><strong>Number of people:</strong> ${safe(booking.people)}</p>
            <p><strong>Email:</strong> ${safe(booking.email)}</p>
        </div>

        <p>Please keep your booking number. To change or cancel your booking, email
        Conference and Reservation Services at <a href="mailto:cars@uh.edu">cars@uh.edu</a>.</p>

        <div class="page-buttons">
            <a href="/booking.html" class="button">Book Another Room</a>
            <a href="/" class="button">Back to Home</a>
        </div>`;

    return layout.makePage('Booking Confirmed', content);
}

module.exports = confirmationPage;
