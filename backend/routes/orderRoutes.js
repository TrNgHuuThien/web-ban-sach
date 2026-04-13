import express, { Router } from "express"
import Order from "../models/Order.js"
import Cart from "../models/Cart.js"
import Book from "../models/Book.js"
import auth from "../middleware/auth.js"

const router = express.Router()

router.post("/", auth, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate("items.book")
        const {shipping, paymentMethod} = req.body

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" })
        }

        let totalPrice = 0 

        const orderItems = []

        for (let item of cart.items) {
            const book = item.book

            if (book.stock < item.quantity) {
                return res.status(400).json({ message: `Not enough stock for ${book.title}` })
            }

            book.stock -= item.quantity
            await book.save()
            
            totalPrice += book.price * item.quantity

            orderItems.push({
                book: book._id,
                quantity: item.quantity,
                price: book.price
            })
        }

        const order = new Order({
            user: req.user.id,
            items: orderItems,
            totalPrice,
            shippingInfo: shipping,
            paymentMethod
        })

        await order.save()

        cart.items = []
        await cart.save()

        res.json({
            message: "Order Created", 
            order
        })

    } catch (error) {
        res.status(500).json(error)
    }
})

router.get("/", auth, async (req, res) => {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.book")
  
    res.json(orders)
})

router.put("/:id/status", async (req, res) => {
    try {
        const { status } = req.body
        
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )

        res.json(order)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

export default router