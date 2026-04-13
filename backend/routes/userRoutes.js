import express from "express"
import User from "../models/User.js"

const router = express.Router() 

router.get("/", async(req, res) => {
    const users = await User.find().select("-password")
    res.json(users)
})

router.delete("/:id", async(req, res) => {
    await User.findByIdAndDelete(req.params.id)
    res.json({ message: "Deleted" })
})

export default router