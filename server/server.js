const express = require('express');
const mongoose = require('mongoose');
require("dotenv").config();

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
})
.catch((err) => {
    console.error("MongoDB connection error:", err.message);
});

// Route (defined outside)
app.get("/", (req, res) => {
    if (mongoose.connection.readyState === 1) {
        res.send("Database is connected and working");
    } else {
        res.send("Database is not connected");
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});