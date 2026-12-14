
const username = sessionStorage.getItem("username");

// If no username is stored, return to login page
if (!username) {
    window.location.href = "index.html";
} else {
    document.getElementById("username").textContent = username;
}

// Display current date
function updateDateTime() {
    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    document.getElementById("date").textContent = date;
    document.getElementById("time").textContent = time;
}

// Update immediately
updateDateTime();

// Update time every second
setInterval(updateDateTime, 1000);

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {
    sessionStorage.removeItem("username");
    window.location.href = "index.html";
});
