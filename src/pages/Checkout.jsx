import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Checkout() {
  const [cart, setCart] = useState([])
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: ""
  })

  const [payment, setPayment] = useState("cod")

  const navigate = useNavigate()

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const token = localStorage.getItem("token")

        const res = await axios.get(
          "http://localhost:5000/api/cart",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setCart(res.data.items || [])
      } catch (err) {
        console.log(err)
      }
    }

    fetchCart()
  }, [])

  const total = cart.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  )

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleOrder = async () => {

    console.log("FORM", form)

    const { name, phone, address } = form

    if (!name || !phone || !address) {
      return alert("Vui lòng nhập đầy đủ thông tin!")
    }

    try {
      const token = localStorage.getItem("token")

      await axios.post(
        "http://localhost:5000/api/orders",
        {
          items: cart,
          totalPrice: total,
          shipping: form,
          paymentMethod: payment
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      alert("Đặt hàng thành công ")
      navigate("/")

    } catch (err) {
      console.log("ERROR:", err.response?.data)
      alert(err.response?.data?.message || "Lỗi đặt hàng")
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      
      <button
        onClick={() => navigate("/cart")}
        className="text-blue-600 hover:underline"
      >
        ← Quay về trang trước
      </button>

      <h1 className="text-3xl font-bold text-black text-center">
        Thanh toán
      </h1>

      <div className="bg-white p-5 rounded shadow space-y-4">

        <input
          name="name"
          value={form.name}
          placeholder="Họ tên"
          onChange={handleChange}
          className="w-full border p-3 rounded bg-white text-black"
        />

        <input
          name="phone"
          value={form.phone}
          placeholder="Số điện thoại"
          onChange={handleChange}
          className="w-full border p-3 rounded bg-white text-black"
        />

        <input
          name="address"
          value={form.address}
          placeholder="Địa chỉ"
          onChange={handleChange}
          className="w-full border p-3 rounded bg-white text-black"
        />

      </div>

      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-xl font-bold mb-4 text-black">
        Hình thức thanh toán
        </h2>

        <div className="space-y-2">

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="cod"
              checked={payment === "cod"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Thanh toán khi nhận hàng (COD)
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="bank"
              checked={payment === "bank"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Chuyển khoản ngân hàng
          </label>

        </div>

      </div>

      {payment === "bank" && (
        <div className="bg-white p-5 rounded shadow text-center">

          <h2 className="text-xl font-bold mb-3 text-black">
            Quét mã để thanh toán
          </h2>

          {(() => {
            const orderId = "DH" + Date.now()

            const qrUrl = `https://img.vietqr.io/image/ACB-39607467-compact.png?amount=${total}&addInfo=${orderId}&accountName=RetroBookStore`

            return (
              <>
                <img src={qrUrl} className="w-60 mx-auto" />

                <p className="mt-2 text-gray-500">
                  Nội dung: {orderId}
                </p>

                <p className="text-red-500 font-bold text-lg">
                  {total.toLocaleString()} đ
                </p>
              </>
            )
          })()}

        </div>
      )}

      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-2xl font-bold mb-4 text-black text-center">
          Sản phẩm
        </h2>

        {cart.map(item => (
          <div key={item._id} className="flex justify-between mb-3">

            <span className="font-medium text-black">
              {item.book.title} x {item.quantity}
            </span>

            <span className="text-black font-semibold">
              {(item.book.price * item.quantity).toLocaleString()} đ
            </span>

          </div>
        ))}

      </div>

      <div className="text-right">

        <h2 className="text-2xl font-bold">
          Tổng: <span className="text-red-500">
            {total.toLocaleString()} đ
          </span>
        </h2>

        <button
          onClick={handleOrder}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
        >
          Đặt hàng
        </button>

      </div>

    </div>
  )
}

export default Checkout