function decline(res, reason) {
    res.redirect('/booking/declined?reason=' + encodeURIComponent(reason));
}

function validateBooking(req, res, next) {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim();
    const room = String(req.body.room || '').trim();
    const date = String(req.body.date || '').trim();
    const start = String(req.body.start || '').trim();
    const end = String(req.body.end || '').trim();
    const people = Number(req.body.people);

    const today = new Date().toLocaleDateString('en-CA');

    if (name === '' || email === '' || room === '' || date === '' || start === '' || end === '' || !req.body.people) {
        return decline(res, 'Please fill out all the fields.');
    }

    if (name.length < 2) {
        return decline(res, 'Please enter your full name.');
    }

    if (!email.includes('@') || !email.includes('.')) {
        return decline(res, 'Please enter a valid email address.');
    }

    if (isNaN(new Date(date).getTime())) {
        return decline(res, 'Please enter a valid date.');
    }
    if (date < today) {
        return decline(res, 'Please choose today or a future date.');
    }

    if (end <= start) {
        return decline(res, 'The end time must be after the start time.');
    }

    if (!Number.isInteger(people) || people < 1) {
        return decline(res, 'The number of people must be 1 or more.');
    }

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
