// bookingRoutes.js
// Routes for booking a room. app.js puts all of these under "/booking".

const express = require('express');
const router = express.Router();

const validateBooking = require('../middleware/validateBooking');
const checkRoom = require('../middleware/checkRoom');
const bookingController = require('../controllers/bookingController');

// GET /booking  -> go to the booking form page
router.get('/', bookingController.showBookingForm);

// POST /booking -> the booking form is sent here
// it goes through 3 steps in order:
//   validateBooking (check the form) -> checkRoom (check the room) -> createBooking (save it)
router.post('/', validateBooking, checkRoom, bookingController.createBooking);

// GET /booking/confirmation/5 -> confirmation page for booking number 5
router.get('/confirmation/:id', bookingController.showConfirmation);

// GET /booking/declined?reason=... -> page that says why the booking was declined
router.get('/declined', bookingController.showDeclined);

module.exports = router;
