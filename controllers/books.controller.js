
const booksService = require("../services/books.service");

const ALLOWED_FIELDS = [
    "id",
    "title",
    "author",
    "year",
    "genre",
    "summary",
    "price"
];

const CREATE_REQUIRED_FIELDS = ALLOWED_FIELDS;

// Get all books
async function getAllBooks(req, res) {
    try {
        const books = await booksService.getAllBooks();
        return res.status(200).json(books);
    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving books"
        });
    }
}

// Get book by ID
async function getBookById(req, res) {
    try {
        const book = await booksService.getBookById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        return res.status(200).json(book);
    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving book"
        });
    }
}

// Validate request fields
function validateAllowedFields(body, allowedFields) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Request body must be a JSON object";
    }

    const unexpectedFields = Object.keys(body).filter(
        field => !allowedFields.includes(field)
    );

    if (unexpectedFields.length > 0) {
        return `Unexpected field(s): ${unexpectedFields.join(", ")}`;
    }

    return null;
}

// Extract useful Mongoose validation errors
function getValidationMessages(error) {
    if (error.name === "ValidationError") {
        return Object.values(error.errors).map(item => item.message);
    }

    if (error.name === "CastError") {
        return [`Invalid value for field: ${error.path}`];
    }

    return [error.message];
}

// CREATE book
async function createBook(req, res) {
    try {
        const fieldError = validateAllowedFields(
            req.body,
            ALLOWED_FIELDS
        );

        if (fieldError) {
            return res.status(400).json({
                message: fieldError
            });
        }

        const missingFields = CREATE_REQUIRED_FIELDS.filter(
            field => !Object.prototype.hasOwnProperty.call(req.body, field)
        );

        if (missingFields.length > 0) {
            return res.status(400).json({
                message: "Required fields are missing",
                errors: missingFields.map(
                    field => `${field} is required`
                )
            });
        }

        const existingBook = await booksService.getBookById(req.body.id);

        if (existingBook) {
            return res.status(409).json({
                message: "A book with this ID already exists"
            });
        }

        const book = await booksService.createBook(req.body);

        return res.status(201).json(book);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "A book with this ID already exists"
            });
        }

        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                message: "Book validation failed",
                errors: getValidationMessages(error)
            });
        }

        return res.status(500).json({
            message: "Error creating book"
        });
    }
}

// UPDATE book
async function updateBook(req, res) {
    try {
        const body = req.body;

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return res.status(400).json({
                message: "Request body must be a JSON object"
            });
        }

        if (Object.prototype.hasOwnProperty.call(body, "id")) {
            return res.status(400).json({
                message: "Book ID cannot be changed"
            });
        }

        const allowedUpdateFields = ALLOWED_FIELDS.filter(
            field => field !== "id"
        );

        const fieldError = validateAllowedFields(
            body,
            allowedUpdateFields
        );

        if (fieldError) {
            return res.status(400).json({
                message: fieldError
            });
        }

        if (Object.keys(body).length === 0) {
            return res.status(400).json({
                message: "At least one update field is required"
            });
        }

        const updatedBook = await booksService.updateBook(
            req.params.id,
            body
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        return res.status(200).json(updatedBook);

    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                message: "Book update validation failed",
                errors: getValidationMessages(error)
            });
        }

        return res.status(500).json({
            message: "Error updating book"
        });
    }
}

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook
};
