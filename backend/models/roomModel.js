// roomModel.js
// Gets the room information from data/rooms.json.
// Each room has:
//   name      - the name shown in the booking form
//   capacity  - the most people the room can hold
//   available - true if the room is open for booking, false if it is closed

const rooms = require('../data/rooms.json');

// return the list of all rooms
function getAllRooms() {
    return rooms;
}

// find one room by its name (upper or lower case both work)
// returns undefined if there is no room with that name
function findRoom(roomName) {
    for (let i = 0; i < rooms.length; i++) {
        if (rooms[i].name.toLowerCase() === roomName.toLowerCase()) {
            return rooms[i];
        }
    }
    return undefined;
}

module.exports = {
    getAllRooms: getAllRooms,
    findRoom: findRoom
};
