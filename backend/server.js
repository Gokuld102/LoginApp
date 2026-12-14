
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/user");
const bcrypt = require("bcrypt");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", function (req, res) {
    res.send("Backend Server is Running!");
});

// Signup route
app.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            username: username,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Signup successful!"
        });

    } catch (error) {
        console.log("Signup Error:", error);

        res.status(500).json({
            message: "Signup failed"
        });
    }
});

// Login route
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Incorrect password"
            });
        }

        res.status(200).json({
            message: "Login successful!",
            username: user.username
        });

    } catch (error) {
        console.log("Login Error:", error);

        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Connect MongoDB Atlas and start server
mongoose.connect(process.env.MONGODB_URI)
    .then(function () {
        console.log("MongoDB Connected Successfully!");

        app.listen(process.env.PORT || 3000, function () {
            console.log("Server running");
        });
    })
    .catch(function (error) {
        console.log("MongoDB Connection Failed!");
        console.log(error);
    });
