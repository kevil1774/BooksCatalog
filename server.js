const mongoose = require("mongoose");
const app = require("./app");

const PORT = 3000;
const MONGO_URI = "mongodb://127.0.0.1:27017/BooksCatalog";

async function startServer() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
