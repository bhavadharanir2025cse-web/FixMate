
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import authRouter from "./routes/auth.js";
import productsRouter from "./routes/products.js";
import usersRouter from "./routes/users.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/users", usersRouter);

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        application: "FixMate Backend",
        message: "Welcome to FixMate!",
        status: "Running"
    });
});

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`FixMate Backend running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server Error:", error.message);
    }
};

startServer();
