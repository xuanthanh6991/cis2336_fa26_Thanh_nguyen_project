const express = require('express');
const router = express.Router();

const validateBooking = require('../middleware/validateBooking');
const checkRoom = require('../middleware/checkRoom');
const bookingController = require('../controllers/bookingController');

router.get('/', bookingController.showBookingForm);

router.post('/', validateBooking, checkRoom, bookingController.createBooking);

router.get('/confirmation/:id', bookingController.showConfirmation);

router.get('/declined', bookingController.showDeclined);

module.exports = router;
