const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/bookings.json');

function getAllBookings() {
    if (!fs.existsSync(filePath)) {
        return [];
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    if (fileContent.trim() === '') {
        return [];
    }

    return JSON.parse(fileContent);
}

function addBooking(newBooking) {
    const bookings = getAllBookings();

    newBooking.id = bookings.length + 1;
    bookings.push(newBooking);

    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2));
    return newBooking;
}

function findBooking(id) {
    const bookings = getAllBookings();
    for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].id === id) {
            return bookings[i];
        }
    }
    return undefined;
}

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
