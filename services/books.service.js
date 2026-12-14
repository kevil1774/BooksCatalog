
const Book = require("../models/book.model");

// Get all books
async function getAllBooks() {
    return await Book.find();
}

// Get a book by its ID
async function getBookById(id) {
    return await Book.findOne({ id });
}

// Create a new book
async function createBook(bookData) {
    const book = new Book(bookData);
    return await book.save();
}

// Update an existing book
async function updateBook(id, updateData) {
    return await Book.findOneAndUpdate(
        { id },
        { $set: updateData },
        {
            new: true,
            runValidators: true,
            context: "query"
        }
    );
}

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook
};
