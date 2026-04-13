import { address } from "framer-motion/client"
import mongoose, { mongo, Schema } from "mongoose"

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    items: [
        {
            book: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Book"
            },
            quantity: Number,
            price: Number
        }
    ],
    totalPrice: Number,
    status: {
        type: String,
        default: "pending" 
    }, 
    shippingInfo: {
        name: String,
        phone: String,
        address: String
    },
    paymentMethod: String, 
    status: {
        type: String,
        enum: ["pending", "processing", "shipping", "delivered"],
        default: "pending"
    }
}, { timestamps: true })

export default mongoose.model("Order", orderSchema)