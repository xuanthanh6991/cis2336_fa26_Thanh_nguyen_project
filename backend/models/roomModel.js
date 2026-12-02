const rooms = require('../data/rooms.json');

function getAllRooms() {
    return rooms;
}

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
