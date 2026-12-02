// declinedPage.js
// Builds the page the user sees when the booking can not be made,
// for example the room is closed, too small, or already booked at that time.

const layout = require('./layout');

// reason - the message that tells the user what went wrong
function declinedPage(reason) {
    const content = `
        <h1>Booking Declined</h1>
        <div class="result-box declined">
            <p class="error">${layout.escapeHtml(reason)}</p>
            <p>Your booking was not saved. Please go back to the form and change your request.</p>
        </div>

        <div class="page-buttons">
            <a href="/booking.html" class="button">Try Again</a>
            <a href="/" class="button">Back to Home</a>
        </div>`;

    return layout.makePage('Booking Declined', content);
}

module.exports = declinedPage;
