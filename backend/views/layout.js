// layout.js
// Helper functions for the pages the server builds
// (booking confirmation, booking declined, page not found).
// makePage() puts the same header, menu and footer around the content
// so these pages look like the rest of the website.

// change special characters so text typed by a user shows up as plain text
// and can not be run as HTML code on the page
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// build a full HTML page
// title   - shown in the browser tab
// content - the HTML that goes inside <main>
// The links start with "/" so they work from any page address.
function makePage(title, content) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - Sugar Land Student Center</title>
    <link rel="stylesheet" href="/css/style.css">
</head>
<body>
    <header>
        <a href="/" class="brand">
            <img src="/images/logo.jpeg" alt="UH Student Centers logo">
            Sugar Land Student Center
        </a>

        <nav>
            <a href="/">Home</a>
            <div class="dropdown">
                <button type="button" id="menu-button">Services &#9662;</button>
                <div id="menu" class="dropdown-menu">
                    <a href="/Thanh_Nguyen_2469918.html#conference">Conference Rooms</a>
                    <a href="/Thanh_Nguyen_2469918.html#game-room">Game Room</a>
                    <a href="/Thanh_Nguyen_2469918.html#creation-station">Creation Station</a>
                    <a href="/Thanh_Nguyen_2469918.html#food-court">Food Court</a>
                </div>
            </div>
            <a href="/faq.html">FAQ</a>
            <a href="/booking.html">Book a Room</a>
        </nav>
    </header>

    <main>
${content}
    </main>

    <footer>
        <p>&copy; 2026 Sugar Land Student Center. Photos from the University of Houston (uh.edu).</p>
    </footer>

    <script src="/js/nav.js"></script>
</body>
</html>`;
}

module.exports = {
    escapeHtml: escapeHtml,
    makePage: makePage
};
