const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const bookingRoutes = require('./routes/bookingRoutes');
const roomRoutes = require('./routes/roomRoutes');
const layout = require('./views/layout');

const app = express();

app.use(logger);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const frontendFolder = path.join(__dirname, '../frontend');
app.use(express.static(frontendFolder));

app.get('/', function (req, res) {
    res.sendFile(path.join(frontendFolder, 'Thanh_Nguyen_2469918.html'));
});

app.use('/booking', bookingRoutes);
app.use('/rooms', roomRoutes);

app.use(function (req, res) {
    const content = `
        <h1>Page Not Found</h1>
        <p class="error">Sorry, the page ${layout.escapeHtml(req.url)} does not exist.</p>
        <div class="page-buttons">
            <a href="/" class="button">Back to Home</a>
        </div>`;
    res.status(404).send(layout.makePage('Page Not Found', content));
});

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

const port = process.env.PORT || 8080;
app.listen(port, function () {
    console.log(`Server is running on http://localhost:${port}`);
});
