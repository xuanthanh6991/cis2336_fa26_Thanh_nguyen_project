const layout = require('./layout');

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
