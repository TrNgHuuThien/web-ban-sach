import axios from "axios"
import { useEffect, useState } from "react"

function Orders() {
  const [orders, setOrders] = useState([])
  const token = localStorage.getItem("token")

  useEffect(() => {
    axios.get("http://localhost:5000/api/orders", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setOrders(res.data))
  }, [])

  return (
    <div className="max-w-5xl mx-auto p-6">

      {orders.map(o => (
        <div key={o._id} className="bg-white p-4 mb-3 rounded shadow">

          {o.items.map(i => (
            <p key={i._id}>
              {i.book?.title} x {i.quantity}
            </p>
          ))}

          <p className="text-red-500 font-bold mt-2">
            Tổng: {o.totalPrice}
          </p>

        </div>
      ))}

    </div>
  )
}

export default Orders