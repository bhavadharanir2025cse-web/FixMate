
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        productName: {
            type: String,
            required: true,
            trim: true
        },

        brand: {
            type: String,
            required: true,
            trim: true
        },

        modelNumber: {
            type: String,
            trim: true
        },

        serialNumber: {
            type: String,
            required: true,
            unique: true
        },

        purchaseDate: {
            type: Date
        },

        warrantyStatus: {
            type: String,
            enum: ["Under Warranty", "Expired", "Unknown"],
            default: "Unknown"
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
