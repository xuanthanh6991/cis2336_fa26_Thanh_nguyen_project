// validateBooking.js
// Middleware that checks the booking form data (req.body) before anything is saved.
// The form data is already parsed by express.urlencoded() in app.js.
//
// If something is wrong -> send the user to the "declined" page with the reason.
// If everything is OK   -> put the cleaned data in req.booking and call next().

// send the user to the declined page and show them the reason
function decline(res, reason) {
    res.redirect('/booking/declined?reason=' + encodeURIComponent(reason));
}

function validateBooking(req, res, next) {
    // get the form fields and remove extra spaces
    // ( || '' gives an empty text if the field was not sent at all )
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim();
    const room = String(req.body.room || '').trim();
    const date = String(req.body.date || '').trim();
    const start = String(req.body.start || '').trim();
    const end = String(req.body.end || '').trim();
    const people = Number(req.body.people);

    // today's date as YYYY-MM-DD, the same format the date input sends
    const today = new Date().toLocaleDateString('en-CA');

    // 1. every field must be filled in
    if (name === '' || email === '' || room === '' || date === '' || start === '' || end === '' || !req.body.people) {
        return decline(res, 'Please fill out all the fields.');
    }

    // 2. name must be at least 2 letters
    if (name.length < 2) {
        return decline(res, 'Please enter your full name.');
    }

    // 3. email needs an @ and a dot (like you@uh.edu)
    if (!email.includes('@') || !email.includes('.')) {
        return decline(res, 'Please enter a valid email address.');
    }

    // 4. the date must be a real date, today or later
    if (isNaN(new Date(date).getTime())) {
        return decline(res, 'Please enter a valid date.');
    }
    if (date < today) {
        return decline(res, 'Please choose today or a future date.');
    }

    // 5. the end time must be after the start time
    if (end <= start) {
        return decline(res, 'The end time must be after the start time.');
    }

    // 6. number of people must be a whole number, 1 or more
    if (!Number.isInteger(people) || people < 1) {
        return decline(res, 'The number of people must be 1 or more.');
    }

    // everything looks good, save the cleaned data for the next steps
    req.booking = {
        name: name,
        email: email,
        room: room,
        date: date,
        start: start,
        end: end,
        people: people
    };
    next();
}

module.exports = validateBooking;
