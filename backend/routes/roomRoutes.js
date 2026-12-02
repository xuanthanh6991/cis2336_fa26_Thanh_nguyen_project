// roomRoutes.js
// Routes to check if a room is available. app.js puts all of these under "/rooms".

const express = require('express');
const router = express.Router();

const roomController = require('../controllers/roomController');

// GET /rooms -> list of all rooms (JSON)
router.get('/', roomController.listRooms);

// GET /rooms/Theater?date=2026-12-05 -> is this room available? (JSON)
router.get('/:name', roomController.getRoomStatus);

module.exports = router;
