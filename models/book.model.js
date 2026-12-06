
const mongoose = require("mongoose");

const currentYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema({
    id: {
        type: String,
        required: [true, "Book ID is required"],
        unique: true,
        immutable: true,
        trim: true,
        minlength: [2, "Book ID must be at least 2 characters"],
        maxlength: [20, "Book ID cannot exceed 20 characters"]
    },

    title: {
        type: String,
        required: [true, "Book title is required"],
        trim: true,
        minlength: [2, "Title must be at least 2 characters"],
        maxlength: [100, "Title cannot exceed 100 characters"]
    },

    author: {
        type: String,
        required: [true, "Author name is required"],
        trim: true,
        minlength: [2, "Author must be at least 2 characters"],
        maxlength: [80, "Author cannot exceed 80 characters"]
    },

    year: {
        type: Number,
        required: [true, "Publication year is required"],
        min: [1400, "Publication year must be 1400 or later"],
        max: [currentYear, "Publication year cannot be in the future"],
        validate: {
            validator: Number.isInteger,
            message: "Publication year must be a whole number"
        }
    },

    genre: {
        type: String,
        required: [true, "Genre is required"],
        trim: true,
        enum: {
            values: [
                "Science Fiction",
                "Classic",
                "Historical Fiction",
                "Fantasy"
            ],
            message: "Genre must be a valid book category"
        }
    },

    summary: {
        type: String,
        required: [true, "Book summary is required"],
        trim: true,
        minlength: [10, "Summary must be at least 10 characters"],
        maxlength: [500, "Summary cannot exceed 500 characters"]
    },

    price: {
        type: mongoose.Schema.Types.Decimal128,
        required: [true, "Book price is required"],
        validate: {
            validator: function(value) {
                if (value == null) return false;

                const price = value.toString();

                return /^\d+(\.\d{1,2})?$/.test(price) &&
                       Number(price) > 0 &&
                       Number(price) <= 10000;
            },
            message: "Price must be greater than 0 and cannot exceed AUD 10,000 (maximum 2 decimal places)"
        }
    }

}, {
    strict: true
});

module.exports = mongoose.model("Book", bookSchema);
