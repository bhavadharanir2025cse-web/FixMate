
import { Router } from "express";
import Product from "../models/Product.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

// POST /api/products - Register a product
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            productName,
            brand,
            modelNumber,
            serialNumber,
            purchaseDate,
            warrantyStatus
        } = req.body || {};

        const normalizedProductName = typeof productName === "string" ? productName.trim() : "";
        const normalizedBrand = typeof brand === "string" ? brand.trim() : "";
        const normalizedSerialNumber = typeof serialNumber === "string" ? serialNumber.trim() : "";
        const normalizedModelNumber = typeof modelNumber === "string" ? modelNumber.trim() : "";
        const allowedWarrantyStatuses = ["Under Warranty", "Expired", "Unknown"];

        if (!normalizedProductName || !normalizedBrand || !normalizedSerialNumber) {
            return res.status(400).json({
                message: "Product name, brand and serial number are required"
            });
        }

        if (warrantyStatus && !allowedWarrantyStatuses.includes(warrantyStatus)) {
            return res.status(400).json({
                message: "Warranty status must be Under Warranty, Expired, or Unknown"
            });
        }

        const normalizedPurchaseDate = purchaseDate || undefined;
        if (
            normalizedPurchaseDate &&
            Number.isNaN(new Date(normalizedPurchaseDate).getTime())
        ) {
            return res.status(400).json({
                message: "Purchase date must be a valid date"
            });
        }

        const existingProduct = await Product.findOne({
            serialNumber: normalizedSerialNumber
        });

        if (existingProduct) {
            return res.status(409).json({
                message: "Serial number already registered"
            });
        }

        const product = await Product.create({
            user: req.user.id,
            productName: normalizedProductName,
            brand: normalizedBrand,
            modelNumber: normalizedModelNumber,
            serialNumber: normalizedSerialNumber,
            purchaseDate: normalizedPurchaseDate,
            warrantyStatus: warrantyStatus || "Unknown"
        });

        res.status(201).json({
            message: "Product registered successfully",
            product
        });

    } catch (error) {
        if (error?.code === 11000) {
            return res.status(409).json({
                message: "Serial number already registered"
            });
        }

        if (error?.name === "ValidationError") {
            return res.status(400).json({
                message: "Product data is invalid"
            });
        }

        console.error("Failed to register product:", error.message);
        res.status(500).json({
            message: "Failed to register product",
        });
    }
});


// GET /api/products - Get logged-in user's products
router.get("/", authMiddleware, async (req, res) => {
    try {
        const products = await Product.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: products.length,
            products
        });

    } catch (error) {
        console.error("Failed to fetch products:", error.message);
        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
});

export default router;
