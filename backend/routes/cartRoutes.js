import express from "express"
import Cart from "../models/Cart.js"
import auth from "../middleware/auth.js"

const router = express.Router()

//lay gio hang user
router.get("/", auth, async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id }).populate("items.book")

        if (!cart) {
            cart = new Cart({ user: req.user.id, items: [] })
            await cart.save()
        }

        const cleanedItems = cart.items.filter(item => {
            return item.book && item.book._id
        })

        if (cleanedItems.length !== cart.items.length) {
            cart.items = cleanedItems
            await cart.save()
        }

        res.json(cart)
    } catch (error) {
        console.log("GET CART ERROR:", error)
        res.status(500).json(error)
    }
})

//Them gio hang
router.post("/", auth, async (req, res) => {
    try {
        const { bookId, quantity } = req.body

        let cart = await Cart.findOne({ user: req.user.id })

        if (!cart) {
            cart = new Cart({ user: req.user.id, items: [] })
        }

        const itemIndex = cart.items.findIndex(
            item => item.book.toString() === bookId
        )

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += quantity || 1
        } else {
            cart.items.push({ book: bookId, quantity: quantity || 1 })
        }

        await cart.save()

        const populatedCart = await Cart.findOne({ user: req.user.id })
            .populate("items.book")

        res.status(200).json(populatedCart)
    } catch (error) {
        console.log("ADD CART ERROR:", error)
        res.status(500).json(error)
    }
})

//Cap nhat so luong
router.put("/:bookId", auth, async (req, res) => {
    try {
      const { quantity } = req.body
  
      const cart = await Cart.findOne({ user: req.user.id })
  
      const item = cart.items.find(
        i => i.book.toString() === req.params.bookId
      )
  
      if (!item) {
        return res.status(404).json({ message: "Item not found" })
      }
  
      item.quantity = quantity
  
      await cart.save()
      res.json(cart)
  
    } catch (err) {
      res.status(500).json(err)
    }
  })

//Xoa san pham
router.delete("/:bookId", auth, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id })
        
        if (!cart) return res.status(404).json({ message: "Cart not found" })
            
        cart.items = cart.items.filter(item => {
            const bookId = item.book._id
                ? item.book._id.toString()
                : item.book.toString()

            return bookId !== req.params.bookId
        })
        
        await cart.save()
        
        res.json(cart)
    } catch (error) {
      res.status(500).json(error)
    }
})

export default router