
require("dotenv").config();

const db = require("./config/database");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test backend
app.get("/", (req, res) => {
    res.send("Welcome to my Portfolio Backend!");
});

// Save contact messages in MySQL
app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }

    const sql = `
        INSERT INTO messages (name, email, message)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.error("Error saving message:", err);

            return res.status(500).json({
                success: false,
                message: "Could not save your message."
            });
        }

        res.status(201).json({
            success: true,
            message: "Your message was saved successfully!",
            id: result.insertId
        });
    });
});

// View messages from MySQL
app.get("/api/messages", (req, res) => {
    const sql = "SELECT * FROM messages ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error retrieving messages:", err);

            return res.status(500).json({
                success: false,
                message: "Could not retrieve messages."
            });
        }

        res.json(results);
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});