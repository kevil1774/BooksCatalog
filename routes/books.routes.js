
const express = require("express");
const router = express.Router();

const booksController = require("../controllers/books.controller");

// GET all books
router.get("/", booksController.getAllBooks);

// GET book by ID
router.get("/:id", booksController.getBookById);

// CREATE a new book
router.post("/", booksController.createBook);

// UPDATE an existing book
router.put("/:id", booksController.updateBook);

module.exports = router;
