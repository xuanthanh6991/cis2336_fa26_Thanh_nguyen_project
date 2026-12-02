// logger.js
// Middleware that prints every request in the terminal, for example:
//   [2:15:30 PM] POST /booking
// It helps to see what the browser asks the server for while testing.

function logger(req, res, next) {
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next(); // go on to the next middleware or route
}

module.exports = logger;
