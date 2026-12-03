import { Router } from "express";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", authMiddleware, async (_req, res) => {
    try {
        const users = await User.find()
            .select("name email createdAt")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: users.length,
            users
        });
    } catch (error) {
        console.error("Failed to fetch users:", error.message);
        res.status(500).json({
            message: "Failed to fetch users"
        });
    }
});

export default router;
