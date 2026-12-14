document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("https://myapp-backend-ei77.onrender.com/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();
        console.log("Login response:", data);

        if (response.ok) {
    sessionStorage.setItem("username", data.username);
    window.location.href = "dashboard.html";
} else {
    alert(data.message);
}

    } catch (error) {
        alert("Unable to connect to server");
        console.log(error);
    }
});