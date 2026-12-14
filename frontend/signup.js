
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("signupMessage");

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    try {
        const response = await fetch("https://myapp-backend-ei77.onrender.com/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Signup successful! Redirecting to Login...";
            message.style.color = "green";

            setTimeout(function() {
                window.location.href = "index.html";
            }, 1500);
        } else {
            message.textContent = data.message || "Signup failed!";
            message.style.color = "red";
        }

    } catch (error) {
        message.textContent = "Backend connection failed!";
        message.style.color = "red";
    }
});
