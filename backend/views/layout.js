function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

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
