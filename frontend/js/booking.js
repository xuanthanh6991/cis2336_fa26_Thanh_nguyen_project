// booking.js
// Front-end code for the booking form.
// 1. When the user picks a room or a date, ask the server if the room is available
//    (GET /rooms/:name) and show the answer under the room list.
// 2. Before the form is sent, check the date and times. If something is wrong,
//    show a message and stop. If it looks good, the form goes to the server (POST /booking).
//    The server checks everything again and shows the confirmation or declined page.

const form = document.getElementById("booking-form");
const room = document.getElementById("room");
const date = document.getElementById("date");
const start = document.getElementById("start");
const end = document.getElementById("end");
const roomStatus = document.getElementById("room-status");
const message = document.getElementById("message");

// true when the server says the room picked can be booked
let roomIsAvailable = true;

// ask the server if the room is available and show the answer
function checkRoom() {
    if (room.value === "") {
        roomStatus.textContent = "";
        roomIsAvailable = true;
        return;
    }

    let url = "/rooms/" + encodeURIComponent(room.value);
    if (date.value !== "") {
        url = url + "?date=" + encodeURIComponent(date.value);
    }

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            roomIsAvailable = data.available;
            roomStatus.textContent = data.message;
            if (data.available) {
                roomStatus.className = "success";
            } else {
                roomStatus.className = "error";
            }
        })
        .catch(function () {
            // the server is not running (for example the page was opened as a file)
            roomIsAvailable = true;
            roomStatus.textContent = "Could not check the room right now. Make sure the server is running.";
            roomStatus.className = "error";
        });
}

room.addEventListener("change", checkRoom);
date.addEventListener("change", checkRoom);

form.addEventListener("submit", function (event) {
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
    message.className = "error";

    if (date.value < today) {
        event.preventDefault(); // stop the form from being sent
        message.textContent = "Please choose today or a future date.";
    } else if (end.value <= start.value) {
        event.preventDefault();
        message.textContent = "The end time must be after the start time.";
    } else if (!roomIsAvailable) {
        event.preventDefault();
        message.textContent = "Sorry, " + room.value + " is not available. Please choose another room.";
    } else {
        // everything looks good, let the form go to the server
        message.textContent = "Sending your request...";
        message.className = "success";
    }
});
