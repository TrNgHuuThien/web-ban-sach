import { useEffect, useState } from "react"
import axios from "axios"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts"

function Dashboard() {
  const [stats, setStats] = useState({
    books: 0,
    users: 0,
    orders: 0,
    revenue: 0
  })

  const [orders, setOrders] = useState([])
  const [books, setBooks] = useState([])
  const [chartData, setChartData] = useState([])

  useEffect(() => {

    const token = localStorage.getItem("token")

    Promise.all([
      axios.get("http://localhost:5000/api/books"),
      axios.get("http://localhost:5000/api/users"),
      axios.get("http://localhost:5000/api/orders", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    ])
    .then(([b, u, o]) => {

      const totalRevenue = o.data.reduce(
        (sum, item) => sum + (item.totalPrice || 0),
        0
      )

      setStats({
        books: b.data.length,
        users: u.data.length,
        orders: o.data.length,
        revenue: totalRevenue
      })

      setOrders(o.data.slice(0, 5))
      setBooks(b.data.slice(0, 5))

      const grouped = {}

      o.data.forEach(order => {
        const date = new Date(order.createdAt).toLocaleDateString()

        if (!grouped[date]) {
          grouped[date] = 0
        }

        grouped[date] += order.totalPrice || 0
      })

      const chartArr = Object.keys(grouped).map(date => ({
        date,
        revenue: grouped[date]
      }))

      setChartData(chartArr)
    })
    .catch(err => console.log(err))

  }, [])

  return (
    <div className="space-y-6">

      <h1 className="text-4xl font-bold text-blue-500">
        Admin Dashboard 
      </h1>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-white p-5 rounded shadow">
          Tổng sản phẩm <br />
          <span className="text-2xl font-bold">{stats.books}</span>
        </div>

        <div className="bg-white p-5 rounded shadow">
          Tổng user <br />
          <span className="text-2xl font-bold">{stats.users}</span>
        </div>

        <div className="bg-white p-5 rounded shadow">
          Tổng đơn <br />
          <span className="text-2xl font-bold">{stats.orders}</span>
        </div>

        <div className="bg-white p-5 rounded shadow">
          Doanh thu <br />
          <span className="text-2xl font-bold text-green-600">
            {stats.revenue.toLocaleString()} đ
          </span>
        </div>

      </div>

      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-2xl font-bold mb-4 text-black">
          Biểu đồ doanh thu
        </h2>

        <div className="w-full h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#3b83f6"/>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-2xl font-bold mb-4 text-black">
          Đơn hàng gần đây
        </h2>

        <table className="w-full">

          <thead>
            <tr className="text-left border-b">
              <th>Email</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(o => (
              <tr key={o._id} className="border-t">

                <td>{o.user?.email}</td>

                <td>{o.totalPrice?.toLocaleString()} đ</td>

                <td>
                  <span className={
                    o.status === "done"
                      ? "text-green-600"
                      : o.status === "shipping"
                      ? "text-blue-500"
                      : "text-yellow-500"
                  }>
                    {o.status}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-2xl font-bold mb-4 text-black">
          Sản phẩm mới
        </h2>

        <div className="grid grid-cols-5 gap-4">

          {books.map(b => (
            <div key={b._id} className="border p-3 rounded text-center">

              <img
                src={b.image}
                className="h-32 mx-auto object-cover"
              />

              <p className="text-sm mt-2 line-clamp-2">
                {b.title}
              </p>

              <p className="text-red-500 font-bold">
                {b.price?.toLocaleString()} đ
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  )
}

export default Dashboard