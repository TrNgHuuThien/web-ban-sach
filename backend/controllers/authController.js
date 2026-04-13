import User from "../models/User.js"
import crypto from "crypto"
import bcrypt from "bcryptjs"

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: "Email không tồn tại" })
    }

    const token = crypto.randomBytes(32).toString("hex")

    user.resetToken = token
    user.resetTokenExpire = Date.now() + 10 * 60 * 1000 // 10 phút

    await user.save()

    res.json({
      message: "Demo: copy token này để reset password",
      token: token,
      link: `http://localhost:5173/reset-password/${token}`
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params
    const { password } = req.body

    const user = await User.findOne({
      resetToken: token,
      resetTokenExpire: { $gt: Date.now() }
    })

    if (!user) {
      return res.status(400).json({ message: "Token hết hạn hoặc sai" })
    }

    user.password = await bcrypt.hash(password, 10)
    user.resetToken = undefined
    user.resetTokenExpire = undefined

    await user.save()

    res.json({ message: "Đổi mật khẩu thành công" })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}