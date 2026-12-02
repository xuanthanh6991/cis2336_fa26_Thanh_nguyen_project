const bookingModel = require('../models/bookingModel');
const confirmationPage = require('../views/confirmationPage');
const declinedPage = require('../views/declinedPage');
const layout = require('../views/layout');

function showBookingForm(req, res) {
    res.redirect('/booking.html');
}

function createBooking(req, res) {
    const savedBooking = bookingModel.addBooking(req.booking);
    console.log('New booking saved: #' + savedBooking.id + ' ' + savedBooking.room + ' on ' + savedBooking.date);
    res.redirect('/booking/confirmation/' + savedBooking.id);
}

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
