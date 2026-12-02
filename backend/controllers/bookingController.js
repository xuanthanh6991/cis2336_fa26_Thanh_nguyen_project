// bookingController.js
// Functions that answer the booking requests.
// routes/bookingRoutes.js decides which function runs for each URL.

const bookingModel = require('../models/bookingModel');
const confirmationPage = require('../views/confirmationPage');
const declinedPage = require('../views/declinedPage');
const layout = require('../views/layout');

// GET /booking
// there is no page called /booking, so send the user to the booking form
function showBookingForm(req, res) {
    res.redirect('/booking.html');
}

// POST /booking
// This only runs if validateBooking and checkRoom said the booking is OK.
// Save the booking, then send the user to the confirmation page.
// (Redirecting means refreshing the confirmation page will not save the booking twice.)
function createBooking(req, res) {
    const savedBooking = bookingModel.addBooking(req.booking);
    console.log('New booking saved: #' + savedBooking.id + ' ' + savedBooking.room + ' on ' + savedBooking.date);
    res.redirect('/booking/confirmation/' + savedBooking.id);
}

// GET /booking/confirmation/:id
// show the confirmation page for one booking, for example /booking/confirmation/3
function showConfirmation(req, res) {
    const id = Number(req.params.id);
    const booking = bookingModel.findBooking(id);

    if (!booking) {
        const content = `
        <h1>Booking Not Found</h1>
        <p class="error">We could not find booking #${layout.escapeHtml(req.params.id)}.</p>
        <div class="page-buttons">
            <a href="/booking.html" class="button">Book a Room</a>
        </div>`;
        return res.status(404).send(layout.makePage('Booking Not Found', content));
    }

    res.send(confirmationPage(booking));
}

// GET /booking/declined?reason=...
// show the declined page with the reason from the middleware
function showDeclined(req, res) {
    let reason = req.query.reason;
    if (!reason) {
        reason = 'Your booking could not be completed.';
    }
    res.send(declinedPage(reason));
}

module.exports = {
    showBookingForm: showBookingForm,
    createBooking: createBooking,
    showConfirmation: showConfirmation,
    showDeclined: showDeclined
};
