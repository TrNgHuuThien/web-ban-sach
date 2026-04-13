import { useEffect, useState } from "react"
import axios from "axios"

function AdminUsers() {
  const [users, setUsers] = useState([])

  const fetchUsers = () => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data))
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa user?")) return

    try { 
      await axios.delete(`http://localhost:5000/api/users/${id}`)
      fetchUsers()
    } catch (err) {
      console.log(err)
      alert("Lỗi xóa")
    }
  }

  const changeRole = async (id, role) => {
    await axios.put(`http://localhost:5000/api/users/${id}`, { role })
    fetchUsers()
  }

  return (
    <div>

      <h2 className="text-3xl font-bold mb-6 text-blue-500">
        Quản Lý Người Dùng
      </h2>

      <table className="w-full bg-white shadow rounded overflow-hidden table-fixed">

        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left w-[35%]">Email</th>
            <th className="p-3 text-left w-[20%]">Tên</th>
            <th className="p-3 text-center w-[20%]">Role</th>
            <th className="p-3 text-center w-[25%]">Hành động</th>
          </tr>
        </thead>

        <tbody>

          {users.map(user => (
            <tr key={user._id} className="text-center border-t">

              <td className="p-3 break-all text-left">{user.email}</td>
              <td className="p-3 text-left">{user.name}</td>

              <td>
                <select
                  value={user.role}
                  onChange={(e) => changeRole(user._id, e.target.value)}
                  className="border border-blue-300 font-semibold outline-none hover:bg-blue-600 px-3 py-1 rounded bg-blue-500 text-white"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>

              <td>
                <button
                  onClick={() => handleDelete(user._id)}
                  className="text-red-500 hover:underline"
                >
                  Xóa
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default AdminUsers