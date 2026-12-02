// checkRoom.js
// Middleware that checks if the room can be booked. It runs after validateBooking.
// It checks that:
//   1. the room exists
//   2. the room is open for booking
//   3. the room is big enough for the number of people
//   4. nobody else booked the room on that date at the same time
//
// If the room is not available -> send the user to the "declined" page with the reason.
// If the room is free          -> call next() so the booking gets saved.

const roomModel = require('../models/roomModel');
const bookingModel = require('../models/bookingModel');

// send the user to the declined page and show them the reason
function decline(res, reason) {
    res.redirect('/booking/declined?reason=' + encodeURIComponent(reason));
}

function checkRoom(req, res, next) {
    const booking = req.booking; // made by validateBooking
    const room = roomModel.findRoom(booking.room);

    // 1. room exists?
    if (!room) {
        return decline(res, 'Sorry, we do not have a room called "' + booking.room + '".');
    }

    // 2. room open?
    if (!room.available) {
        return decline(res, 'Sorry, ' + room.name + ' is not available. Please choose another room.');
    }

    // 3. room big enough?
    if (booking.people > room.capacity) {
        return decline(res, 'Sorry, ' + room.name + ' only holds ' + room.capacity + ' people. Please choose a bigger room.');
    }

    // 4. room free at that time?
    if (bookingModel.isTimeTaken(room.name, booking.date, booking.start, booking.end)) {
        return decline(res, 'Sorry, ' + room.name + ' is already booked on ' + booking.date +
            ' between those times. Please choose another time or room.');
    }

    // the room is free, use the exact room name from our list and go to the next step
    booking.room = room.name;
    next();
}

module.exports = checkRoom;
