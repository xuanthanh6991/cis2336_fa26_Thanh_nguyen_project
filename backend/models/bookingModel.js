// bookingModel.js
// Reads and saves the room bookings in data/bookings.json.
// The file is made the first time someone books a room.

const fs = require('fs');     // file system: check / read / write a file
const path = require('path'); // path: build the path to the file

const filePath = path.join(__dirname, '../data/bookings.json');

// read all bookings from the file
// returns an empty list if nobody booked a room yet
function getAllBookings() {
    if (!fs.existsSync(filePath)) {
        return [];
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8'); // utf-8 = read the file as text
    if (fileContent.trim() === '') {
        return [];
    }

    return JSON.parse(fileContent); // change the text into a JavaScript array
}

// add a new booking to the file
// gives the booking an id number and returns the saved booking
function addBooking(newBooking) {
    const bookings = getAllBookings();

    newBooking.id = bookings.length + 1;
    bookings.push(newBooking);

    // null, 2 = add spaces so the file is easy to read
    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2));
    return newBooking;
}

// find one booking by its id number
// returns undefined if the booking does not exist
function findBooking(id) {
    const bookings = getAllBookings();
    for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].id === id) {
            return bookings[i];
        }
    }
    return undefined;
}

// get all bookings for one room on one date
function getBookingsForRoom(roomName, date) {
    const bookings = getAllBookings();
    const result = [];
    for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].room === roomName && bookings[i].date === date) {
            result.push(bookings[i]);
        }
    }
    return result;
}

// check if the room is already booked on that date at the same time
// two bookings overlap when the new one starts before the old one ends
// AND ends after the old one starts.
// Times look like "09:30" (24 hour), so comparing them as text works.
function isTimeTaken(roomName, date, start, end) {
    const sameDayBookings = getBookingsForRoom(roomName, date);
    for (let i = 0; i < sameDayBookings.length; i++) {
        const oldBooking = sameDayBookings[i];
        if (start < oldBooking.end && end > oldBooking.start) {
            return true;
        }
    }
    return false;
}

module.exports = {
    getAllBookings: getAllBookings,
    addBooking: addBooking,
    findBooking: findBooking,
    getBookingsForRoom: getBookingsForRoom,
    isTimeTaken: isTimeTaken
};
