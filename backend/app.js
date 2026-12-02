// app.js
// Main file for the back-end server of the Sugar Land Student Center website.
// It sets up Express, adds the middleware, connects the routes and starts the server.
// Run it from the project folder with:  npm start   (or: node backend/app.js)

// ---------- Step 1: load the modules ----------
const express = require('express');
const path = require('path'); // path module: builds file paths that work on any computer

const logger = require('./middleware/logger');
const bookingRoutes = require('./routes/bookingRoutes');
const roomRoutes = require('./routes/roomRoutes');
const layout = require('./views/layout');

const app = express();

// ---------- Step 2: middleware ----------
// print every request in the terminal (helps when testing)
app.use(logger);

// parse the data sent to the server, after this the form fields are in req.body
app.use(express.urlencoded({ extended: true })); // data from an HTML form
app.use(express.json());                         // data sent as JSON

// serve the front-end files (html, css, js, images) from the frontend folder
const frontendFolder = path.join(__dirname, '../frontend');
app.use(express.static(frontendFolder));

// ---------- Step 3: routes ----------
// the homepage file is not called index.html, so send it when someone opens "/"
app.get('/', function (req, res) {
    res.sendFile(path.join(frontendFolder, 'Thanh_Nguyen_2469918.html'));
});

app.use('/booking', bookingRoutes); // POST /booking, GET /booking/confirmation/:id, GET /booking/declined
app.use('/rooms', roomRoutes);      // GET /rooms, GET /rooms/:name

// ---------- Step 4: error handling ----------
// 404 - no route matched the address
app.use(function (req, res) {
    const content = `
        <h1>Page Not Found</h1>
        <p class="error">Sorry, the page ${layout.escapeHtml(req.url)} does not exist.</p>
        <div class="page-buttons">
            <a href="/" class="button">Back to Home</a>
        </div>`;
    res.status(404).send(layout.makePage('Page Not Found', content));
});

// 500 - something broke in our code (for example the bookings file could not be read)
// Express knows this is the error handler because it has 4 parameters (err comes first).
app.use(function (err, req, res, next) {
    console.log('Server error: ' + err.message);
    const content = `
        <h1>Something Went Wrong</h1>
        <p class="error">Sorry, the server had a problem with your request. Please try again later.</p>
        <div class="page-buttons">
            <a href="/" class="button">Back to Home</a>
        </div>`;
    res.status(err.status || 500).send(layout.makePage('Server Error', content));
});

// ---------- Step 5: start the server ----------
const port = process.env.PORT || 8080;
app.listen(port, function () {
    console.log(`Server is running on http://localhost:${port}`);
});
