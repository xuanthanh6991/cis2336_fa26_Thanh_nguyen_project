// app.js
// Main file for the back-end server of the Sugar Land Student Center website.
// It sets up Express, serves the front-end files and starts the server.
// Run it from the project folder with:  npm start   (or: node backend/app.js)

// ---------- Step 1: load the modules ----------
const express = require('express');
const path = require('path'); // path module: builds file paths that work on any computer

const app = express();

// ---------- Step 2: serve the front-end files ----------
// html, css, js and images all come from the frontend folder
const frontendFolder = path.join(__dirname, '../frontend');
app.use(express.static(frontendFolder));

// the homepage file is not called index.html, so send it when someone opens "/"
app.get('/', function (req, res) {
    res.sendFile(path.join(frontendFolder, 'Thanh_Nguyen_2469918.html'));
});

// ---------- Step 3: start the server ----------
const port = process.env.PORT || 8080;
app.listen(port, function () {
    console.log(`Server is running on http://localhost:${port}`);
});
