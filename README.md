# Sugar Land Student Center Room Booking App

A website for the UH Sugar Land Student Center where students can see the center's services and book a room. A Node.js + Express server checks each booking and saves it.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933)
![Express](https://img.shields.io/badge/Express-5-000000)
![Course](https://img.shields.io/badge/UH-CIS%202336-c8102e)

## Description

The front end (HTML, CSS and JavaScript) has a homepage, an FAQ page and a booking form. This README is mostly about the **back end** in the `backend` folder, which:

- serves the website pages
- gets the booking form with a **POST** request
- uses **middleware** to read the form data, check it, and check if the room is available
- saves good bookings in a JSON file
- shows a **confirmation** page or a **declined** page (with the reason) using **GET** requests
- answers **GET** requests that ask if a room is available, so the form can show it right away

**Why Node.js and Express?** We already use JavaScript in the browser, so using it on the server too means one language for the whole project. Express makes routes and middleware short and easy to read. I used a JSON file instead of a database to keep the project simple.

**Challenges I had**

- Finding two bookings that overlap in time. The check is "the new booking starts before the old one ends, and ends after the old one starts" (see `isTimeTaken` in `backend/models/bookingModel.js`).
- Showing text the user typed (like their name) on a page without letting them add HTML or scripts. `escapeHtml` in `backend/views/layout.js` fixes this.
- If the server sent the confirmation page straight from the POST, refreshing the page would book the room again. Now the server redirects to a GET page after saving.

**Features I want to add later**

- a real database instead of a JSON file
- send a confirmation email
- let users cancel or change a booking
- an admin page to see all bookings and open or close rooms

## Table of Contents

- [How to Install and Run the Project](#how-to-install-and-run-the-project)
- [How to Use the Project](#how-to-use-the-project)
- [Project Structure](#project-structure)
- [How the Back End Works](#how-the-back-end-works)
  - [Routes](#routes)
  - [Middleware](#middleware)
  - [Form and Room Checks](#form-and-room-checks)
  - [Data Files](#data-files)
  - [Error Handling](#error-handling)
- [How to Test](#how-to-test)
- [How to Contribute](#how-to-contribute)
- [Credits](#credits)
- [License](#license)

## How to Install and Run the Project

**You need:** [Node.js](https://nodejs.org/) version 18 or newer (npm comes with it) and Git.

1. Clone the repository and go into the folder:

   ```bash
   git clone https://github.com/xuanthanh6991/cis2336_fa26_Thanh_nguyen_project.git
   cd cis2336_fa26_Thanh_nguyen_project
   ```

2. Install the packages (this installs Express):

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

   You should see `Server is running on http://localhost:8080` in the terminal.

4. Open http://localhost:8080 in your browser.

To stop the server press `Ctrl + C` in the terminal. To use a different port, start it with `PORT=3000 npm start`.

> Open the site through the server (http://localhost:8080), not by double-clicking the HTML files. The booking form needs the server to work.

## How to Use the Project

1. Open http://localhost:8080 and click **Book a Room**.
2. Pick a room. The message under the list says if the room is open. If you pick a date too, it also shows the times that are already booked that day.

   ![Booking form showing that the Theater is available and which times are booked](docs/screenshots/booking-form.jpg)

3. Fill out the rest of the form and click **Request Booking**.
4. If the booking is OK, it is saved and you see the confirmation page with your booking number.

   ![Booking confirmed page with booking number, room, date, time and number of people](docs/screenshots/booking-confirmed.jpg)

5. If something is wrong (room closed, room too small, time already taken, date in the past...), you see the declined page with the reason. Click **Try Again** to go back to the form.

   ![Booking declined page that says the Theater is already booked at that time](docs/screenshots/booking-declined.jpg)

The site does not need a login.

## Project Structure

```text
CIS2336-FA26-project-ThanhNguyen/
├── backend/
│   ├── app.js                      # starts the server, adds middleware and routes
│   ├── routes/
│   │   ├── bookingRoutes.js        # URLs that start with /booking
│   │   └── roomRoutes.js           # URLs that start with /rooms
│   ├── controllers/
│   │   ├── bookingController.js    # saves bookings, shows confirmation / declined pages
│   │   └── roomController.js       # answers "is this room available?"
│   ├── middleware/
│   │   ├── logger.js               # prints each request in the terminal
│   │   ├── validateBooking.js      # checks the form fields
│   │   └── checkRoom.js            # checks if the room can be booked
│   ├── models/
│   │   ├── roomModel.js            # reads the room list
│   │   └── bookingModel.js         # reads / saves bookings, checks time overlap
│   ├── views/
│   │   ├── layout.js               # same header, menu and footer for server pages
│   │   ├── confirmationPage.js     # "Booking Confirmed" page
│   │   └── declinedPage.js         # "Booking Declined" page
│   └── data/
│       ├── rooms.json              # list of rooms (name, capacity, available)
│       └── bookings.json           # saved bookings (made by the server, not in Git)
├── frontend/
│   ├── Thanh_Nguyen_2469918.html   # homepage
│   ├── faq.html
│   ├── booking.html                # booking form (sends POST /booking)
│   ├── css/style.css
│   ├── js/
│   │   ├── nav.js                  # Services dropdown menu
│   │   ├── food-menu.js            # food court menu buttons
│   │   └── booking.js              # checks the form, asks GET /rooms/:name
│   └── images/
├── docs/screenshots/               # pictures used in this README
├── package.json
└── README.md
```

The back end follows a simple **routes → middleware → controllers → models / views** pattern:

- **routes** decide which code runs for a URL
- **middleware** checks the request before it gets to the controller
- **controllers** do the work and send the answer
- **models** read and write the data files
- **views** build the HTML pages the server sends back

## How the Back End Works

What happens when someone sends the booking form:

```text
browser form
   │  POST /booking  (name, email, room, date, start, end, people)
   ▼
express.urlencoded()   puts the form fields in req.body
   ▼
validateBooking        are all fields filled in and correct?  ── no ──► redirect to /booking/declined?reason=...
   ▼ yes
checkRoom              is the room open, big enough and free? ── no ──► redirect to /booking/declined?reason=...
   ▼ yes
createBooking          save it in data/bookings.json
   ▼
redirect to /booking/confirmation/:id  ──►  GET shows the confirmation page
```

### Routes

| Method | URL | What it does | Answer |
|--------|-----|--------------|--------|
| GET | `/` | Homepage | HTML page |
| GET | `/booking` | Sends you to the booking form | Redirect to `/booking.html` |
| POST | `/booking` | Gets the booking form, checks it, saves it | Redirect to the confirmation or declined page |
| GET | `/booking/confirmation/:id` | Confirmation page for one booking, e.g. `/booking/confirmation/3` | HTML page, or 404 if the booking does not exist |
| GET | `/booking/declined?reason=...` | Declined page that shows the reason | HTML page |
| GET | `/rooms` | List of all rooms | JSON |
| GET | `/rooms/:name?date=YYYY-MM-DD` | Is this room available? `date` is optional and adds the times already booked that day | JSON, or 404 if the room does not exist |
| GET | any other file, e.g. `/faq.html` | Front-end files from the `frontend` folder | The file |

Example answer from `GET /rooms/Theater?date=2026-12-05`:

```json
{
  "room": "Theater",
  "capacity": 100,
  "available": true,
  "bookedTimes": ["10:00 - 12:00"],
  "message": "Theater is available (up to 100 people). Already booked on 2026-12-05: 10:00 - 12:00."
}
```

### Middleware

They run in this order (see `backend/app.js`):

| Middleware | File | What it does |
|------------|------|--------------|
| `logger` | `middleware/logger.js` | Prints the time, method and URL of each request, e.g. `[2:15:30 PM] POST /booking` |
| `express.urlencoded()` | built into Express | Reads the HTML form data into `req.body` |
| `express.json()` | built into Express | Reads JSON data into `req.body` |
| `express.static()` | built into Express | Sends the files in `frontend/` |
| `validateBooking` | `middleware/validateBooking.js` | Checks the form fields (only on `POST /booking`) |
| `checkRoom` | `middleware/checkRoom.js` | Checks the room (only on `POST /booking`) |
| 404 handler | `app.js` | Shows "Page Not Found" when no route matches |
| error handler | `app.js` | Shows "Something Went Wrong" if the code crashes |

### Form and Room Checks

`validateBooking` declines the booking if:

- a field is empty
- the name is shorter than 2 letters
- the email does not have an `@` and a `.`
- the date is not a real date, or it is before today
- the end time is not after the start time
- the number of people is not a whole number of 1 or more

`checkRoom` declines the booking if:

- the room is not in `rooms.json`
- the room has `"available": false`
- there are more people than the room holds
- the room is already booked on that date at an overlapping time (back-to-back is OK, like 10:00–12:00 and then 12:00–14:00)

The front end (`frontend/js/booking.js`) checks the date and times before sending too, so users find mistakes faster. The server always checks again, because someone could skip the browser checks.

### Data Files

**`backend/data/rooms.json`**: the rooms. To close a room, set `"available"` to `false` and restart the server. If you add a room, also add it to the `<select>` in `frontend/booking.html`.

```json
{ "name": "Theater", "capacity": 100, "available": true }
```

**`backend/data/bookings.json`**: the saved bookings. The server makes this file the first time someone books a room. It is in `.gitignore` so test bookings do not go to GitHub. Delete the file to start over.

```json
{
  "name": "Test Student",
  "email": "test@uh.edu",
  "room": "Theater",
  "date": "2026-12-05",
  "start": "10:00",
  "end": "12:00",
  "people": 30,
  "id": 1
}
```

### Error Handling

| What happens | What the user sees | Status code |
|--------------|--------------------|-------------|
| Form field missing or wrong | Declined page with the reason | 302 redirect, then 200 |
| Room closed, too small, or already booked | Declined page with the reason | 302 redirect, then 200 |
| Booking number does not exist | "Booking Not Found" page | 404 |
| Room name does not exist (`/rooms/:name`) | JSON with `"available": false` and a message | 404 |
| URL does not exist | "Page Not Found" page | 404 |
| Bad JSON sent to the server | "Something Went Wrong" page | 400 |
| Code error (for example a broken `bookings.json`) | "Something Went Wrong" page; the error is printed in the terminal | 500 |
| Server not running when the form checks a room | Message under the room list: "Could not check the room right now..." | (no answer) |

All text that came from the user is passed through `escapeHtml()` before it goes into a page.

## How to Test

There are no automated tests yet. These are the manual tests I ran with the server on. Use a future date for each.

| Test | Steps | Expected result |
|------|-------|-----------------|
| Good booking | Theater, 10:00–12:00, 30 people | Confirmation page, booking #1 |
| Time already taken | Theater, same date, 11:00–13:00 | Declined: "Theater is already booked..." |
| Back-to-back booking | Theater, same date, 12:00–14:00 | Confirmation page |
| Closed room | Meeting Room B | Declined: "Meeting Room B is not available" |
| Room too small | Meeting Room A, 50 people | Declined: "only holds 20 people" |
| Past date | Yesterday's date | Declined: "Please choose today or a future date" |
| End before start | 15:00–14:00 | Declined: "The end time must be after the start time" |
| HTML in name | Name `<b>Hi</b>` | Confirmation shows the text `<b>Hi</b>`, not bold |
| Room status | Pick Theater, then a date with bookings | Message lists the booked times |
| Unknown page | Open `/abc` | "Page Not Found" (404) |

You can also test the server from the terminal with `curl` (while `npm start` is running):

```bash
curl http://localhost:8080/rooms/Theater
```

```bash
curl -i -X POST http://localhost:8080/booking -d "name=Test Student" -d "email=test@uh.edu" -d "room=Theater" -d "date=2026-12-05" -d "start=10:00" -d "end=12:00" -d "people=30"
```

The second one should answer `302 Found` with `Location: /booking/confirmation/...`.

## How to Contribute

This is a class project, so it is not open for outside contributions. Teammates can:

1. Make a new branch: `git checkout -b my-change`
2. Commit with a clear message that says what changed
3. Push the branch and open a pull request

Please keep the same folder structure (routes, controllers, middleware, models, views) and add a comment at the top of every new file that says what it does.

## Credits

- Made by Thanh Nguyen ([@xuanthanh6991](https://github.com/xuanthanh6991)) for CIS 2336 at the University of Houston, Fall 2026.
- Photos and Student Center information are from the University of Houston website (uh.edu).
- [Express documentation](https://expressjs.com/) for routing and middleware.
- README layout based on the freeCodeCamp article [How to Write a Good README File for Your GitHub Project](https://www.freecodecamp.org/news/how-to-write-a-good-readme-file).

## License

This project is class work for CIS 2336 at the University of Houston. It does not have an open-source license.
