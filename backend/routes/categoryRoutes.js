import express from "express"
import Category from "../models/Category.js"

const router = express.Router()

// GET ALL
router.get("/", async (req, res) => {
  const data = await Category.find()
  res.json(data)
})

// CREATE
router.post("/", async (req, res) => {
  const category = new Category(req.body)
  await category.save()
  res.json(category)
})

router.delete("/:id", async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id)
    res.json({ message: "Đã xóa"})
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router