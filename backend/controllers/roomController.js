// roomController.js
// Functions that tell the browser which rooms are available.
// The booking form uses GET /rooms/:name to show if the room picked is available.
// All answers are sent back as JSON.

const roomModel = require('../models/roomModel');
const bookingModel = require('../models/bookingModel');

// GET /rooms
// send the list of all rooms
function listRooms(req, res) {
    res.json(roomModel.getAllRooms());
}

// GET /rooms/:name        example: /rooms/Theater
// GET /rooms/:name?date=  example: /rooms/Theater?date=2026-12-05
// tell if the room is available. If a date is given, also list the times
// that are already booked on that day.
function getRoomStatus(req, res) {
    const room = roomModel.findRoom(req.params.name);

    // no room with that name
    if (!room) {
        return res.status(404).json({
            room: req.params.name,
            available: false,
            bookedTimes: [],
            message: 'There is no room called "' + req.params.name + '".'
        });
    }

    // the room is closed
    if (!room.available) {
        return res.json({
            room: room.name,
            capacity: room.capacity,
            available: false,
            bookedTimes: [],
            message: room.name + ' is not available. Please choose another room.'
        });
    }

    // the room is open, find the times already booked on that date
    const date = req.query.date;
    const bookedTimes = [];
    if (date) {
        const bookings = bookingModel.getBookingsForRoom(room.name, date);
        for (let i = 0; i < bookings.length; i++) {
            bookedTimes.push(bookings[i].start + ' - ' + bookings[i].end);
        }
    }

    let message = room.name + ' is available (up to ' + room.capacity + ' people).';
    if (bookedTimes.length > 0) {
        message = message + ' Already booked on ' + date + ': ' + bookedTimes.join(', ') + '.';
    }

    res.json({
        room: room.name,
        capacity: room.capacity,
        available: true,
        bookedTimes: bookedTimes,
        message: message
    });
}

module.exports = {
    listRooms: listRooms,
    getRoomStatus: getRoomStatus
};
