const roomModel = require('../models/roomModel');
const bookingModel = require('../models/bookingModel');

function decline(res, reason) {
    res.redirect('/booking/declined?reason=' + encodeURIComponent(reason));
}

function checkRoom(req, res, next) {
    const booking = req.booking;
    const room = roomModel.findRoom(booking.room);

    if (!room) {
        return decline(res, 'Sorry, we do not have a room called "' + booking.room + '".');
    }

    if (!room.available) {
        return decline(res, 'Sorry, ' + room.name + ' is not available. Please choose another room.');
    }

    if (booking.people > room.capacity) {
        return decline(res, 'Sorry, ' + room.name + ' only holds ' + room.capacity + ' people. Please choose a bigger room.');
    }

    if (bookingModel.isTimeTaken(room.name, booking.date, booking.start, booking.end)) {
        return decline(res, 'Sorry, ' + room.name + ' is already booked on ' + booking.date +
            ' between those times. Please choose another time or room.');
    }

    booking.room = room.name;
    next();
}

module.exports = checkRoom;
