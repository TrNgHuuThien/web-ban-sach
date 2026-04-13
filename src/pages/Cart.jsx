import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import Footer from "../components/Footer"

function Cart() {
  const [cart, setCart] = useState([])
  const navigate = useNavigate()

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token")
      console.log("TOKEN:", token)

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

  useEffect(() => {
    fetchCart()
  }, [])

  const updateQuantity = async (bookId, quantity) => {
    if (quantity < 1) return

    try {
      const token = localStorage.getItem("token")

      await axios.put(
        `http://localhost:5000/api/cart/${bookId}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      fetchCart()
    } catch (err) {
      console.log(err)
    }
  }

  const removeItem = async (bookId) => {
    if (!window.confirm("Bạn chắc chắn muốn xoá?")) return

    try {
      const token = localStorage.getItem("token")

      await axios.delete(
        `http://localhost:5000/api/cart/${bookId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      fetchCart()
    } catch (err) {
      console.log(err)
      alert("Xoá thất bại")
    }
  }

  const total = cart.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  )

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6 text-black">
        Giỏ hàng của bạn
      </h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-500">
          Giỏ hàng trống 
        </div>
      ) : (

        <div className="space-y-4">

          {cart.map(item => (
            <div
              key={item._id}
              className="flex items-center justify-between bg-white p-4 rounded shadow hover:shadow-lg transition"
            >

              <img
                src={item.book.image}
                alt=""
                className="w-24 h-28 object-cover rounded"
              />

              <div className="flex-1 ml-4">
                <h3 className="font-semibold text-lg">
                  {item.book.title}
                </h3>

                <p className="text-red-500 font-bold">
                  {item.book.price.toLocaleString()} đ
                </p>
              </div>

              <div className="flex items-center gap-2">

                <button
                  onClick={() =>
                    updateQuantity(item.book._id, item.quantity - 1)
                  }
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>

                <span className="font-bold text-lg">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    updateQuantity(item.book._id, item.quantity + 1)
                  }
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>

              </div>

              <div className="w-32 text-center font-semibold">
                {(item.book.price * item.quantity).toLocaleString()} đ
              </div>

              <button
                onClick={() => removeItem(item.book._id)}
                className="text-red-500 hover:underline"
              >
                Xoá
              </button>

            </div>
          ))}

          <div className="text-right mt-6 border-t pt-4">

            <h2 className="text-2xl font-bold">
              Tổng tiền:{" "}
              <span className="text-red-500">
                {total.toLocaleString()} đ
              </span>
            </h2>

            <button
              onClick={() => navigate("/checkout")} 
              className="mt-4 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
              Thanh toán
            </button>

          </div>

        </div>
      )}
      
    </div>
  )
}

export default Cart