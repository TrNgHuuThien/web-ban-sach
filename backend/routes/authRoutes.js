import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/User.js"
import { forgotPassword, resetPassword } from "../controllers/authController.js"

const router = express.Router()

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body
        
        const existingUser = await User.findOne({ email })
        
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" })
        }
        
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        
        const user = new User({
            name,
            email,
            password: hashedPassword
        })
        
        await user.save()
        
        res.json({ message: "Register success" })
    } catch (error) {
      res.status(500).json(error)
    }
})

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body
        
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Wrong password" })
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            "SECRET_KEY",
            { expiresIn: "1d" }
        )
        
        res.json({
            message: "Login success",
            token,
            user
        })
    } catch (error) {
      res.status(500).json(error)
    }
})

router.post("/forgot-password", forgotPassword)
router.post("/reset-password/:token", resetPassword)

export default router