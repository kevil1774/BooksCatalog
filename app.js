
const express = require("express");
const path = require("path");

const app = express();

// Import book routes
const booksRoutes = require("./routes/books.routes");

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Integrity check endpoint
app.get("/api/integrity-check42", (req, res) => {
    return res.sendStatus(204);
});

// Mount API routes
app.use("/api/books", booksRoutes);

// Export app for server.js
module.exports = app;
