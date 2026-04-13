import { Outlet, useNavigate } from "react-router-dom"
import { useEffect } from "react"

function AdminLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"))

    if (!user || user.role !== "admin") {
      navigate("/")
    }
  }, [])

  return (
    <div className="flex min-h-screen">

      <div className="w-64 bg-gray-800 text-white p-4">

        <h2 className="text-xl font-bold mb-6">Admin</h2>

        <div className="space-y-3">

          <div onClick={() => navigate("/admin")} className="cursor-pointer">
            Dashboard
          </div>

          <div onClick={() => navigate("/admin/products")} className="cursor-pointer">
            Sản phẩm
          </div>

          <div onClick={() => navigate("/admin/users")} className="cursor-pointer">
            Người dùng
          </div>

          <div onClick={() => navigate("/admin/orders")} className="cursor-pointer">
            Đơn hàng
          </div>

        </div>

      </div>

      <div className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </div>

    </div>
  )
}

export default AdminLayout