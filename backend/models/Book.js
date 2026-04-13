import mongoose, { mongo } from "mongoose"

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    price: Number,
    image: String,
    description: String,

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    stock: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);