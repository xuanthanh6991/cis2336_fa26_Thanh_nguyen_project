const roomModel = require('../models/roomModel');
const bookingModel = require('../models/bookingModel');

function listRooms(req, res) {
    res.json(roomModel.getAllRooms());
}

function getRoomStatus(req, res) {
    const room = roomModel.findRoom(req.params.name);

    if (!room) {
        return res.status(404).json({
            room: req.params.name,
            available: false,
            bookedTimes: [],
            message: 'There is no room called "' + req.params.name + '".'
        });
    }

    if (!room.available) {
        return res.json({
            room: room.name,
            capacity: room.capacity,
            available: false,
            bookedTimes: [],
            message: room.name + ' is not available. Please choose another room.'
        });
    }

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
