import { useEffect, useState } from "react"
import axios from "axios"

function AdminOrders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("token")

    axios.get("http://localhost:5000/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setOrders(res.data))
    .catch(err => console.log(err))
  }, [])

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-blue-500">
        Quản Lý Đơn Hàng
      </h1>

      <div className="bg-white p-5 rounded shadow">

        <table className="w-full">

          <thead>
            <tr className="text-left border-b">
              <th className="p-3">Khách hàng</th>
              <th className="p-3">Tổng tiền</th>
              <th className="p-3">Trạng thái</th>
              <th className="p-3">Ngày</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(o => (
              <tr key={o._id} className="border-t hover:bg-gray-50">

                <td className="p-3">
                  {o.user?.email}
                </td>

                <td className="p-3 font-semibold text-red-500">
                  {o.totalPrice?.toLocaleString()} đ
                </td>

                <td className="p-3">
                  <select 
                    value={o.status}
                    onChange={async (e) => {
                      try {
                        const token = localStorage.getItem("token")

                        await axios.put(
                          `http://localhost:5000/api/orders/${o._id}/status`,
                          { status: e.target.value },
                          {
                            headers: {
                              Authorization: `Bearer ${token}`
                            }
                          }
                        )

                        alert("Cập nhật thành công")

                        setOrders(prev => 
                          prev.map(item => 
                            item._id === o._id
                              ? { ...item, status: e.target.value }
                              : item
                          )
                        )

                      } catch (err) {
                        console.log(err)
                        alert("Lỗi")
                      }
                    }}
                    className={`px-2 py-1 rounded text-sm text-white
                      ${o.status === "pending" && "bg-yellow-500"}
                      ${o.status === "processing" && "bg-blue-500"}
                      ${o.status === "shipped" && "bg-purple-500"}
                      ${o.status === "delivered" && "bg-green-500"}
                    `}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>

                <td className="p-3 text-gray-500">
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  )
}

export default AdminOrders