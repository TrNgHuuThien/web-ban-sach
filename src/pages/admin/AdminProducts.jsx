import { useEffect, useState } from "react"
import axios from "axios"

function AdminProducts() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    description: "",
    stock: ""
  })

  const [editingId, setEditingId] = useState(null)

  const fetchBooks = () => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
  }

  const fetchCategories = () => {
    axios.get("http://localhost:5000/api/categories")
      .then(res => setCategories(res.data))
  }

  useEffect(() => {
    fetchBooks()
    fetchCategories()
  }, [])

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token")

      if (!token) {
        alert("Bạn chưa đăng nhập")
        return
      }

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/books/${editingId}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
      } else {
        await axios.post(
          "http://localhost:5000/api/books",
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
      }

      setForm({
        title: "",
        price: "",
        category: "",
        image: "",
        description: ""
      })

      setEditingId(null)
      fetchBooks()

    } catch (err) {
      console.log(err)
      alert("Không có quyền hoặc lỗi server")
    }
  }

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token")

    await axios.delete(
      `http://localhost:5000/api/books/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    fetchBooks()
  }

  const handleEdit = (book) => {
    setForm({
      title: book.title,
      price: book.price,
      image: book.image,
      description: book.description,
      category: book.category?._id 
    })

    setEditingId(book._id)
  }

  return (
    <div>

      <h2 className="text-3xl font-bold mb-4 text-blue-500">
        Quản Lý Sản Phẩm
      </h2>

      <div className="bg-white p-4 rounded shadow mb-4">

        <input
          placeholder="Tên"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="w-full border p-2 mb-2 bg-white"
        />

        <input
          placeholder="Giá"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          className="w-full border p-2 mb-2 bg-white"
        />

        <input 
          placeholder="Số lượng kho"
          value={form.stock}
          onChange={e => setForm({ ...form, stock: e.target.value })}
          className="w-full border p-2 mb-2 bg-white"
        />

        <select
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          className="w-full border p-2 mb-2 bg-white"
        >
          <option value="">Chọn thể loại</option>

          {categories.map(c => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Link ảnh"
          value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })}
          className="w-full border p-2 mb-2 bg-white"
        />

        <textarea
          placeholder="Mô tả"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          className="w-full border p-2 mb-2 bg-white"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId ? "Cập nhật" : "Thêm"}
        </button>

      </div>

      <table className="w-full bg-white">

        <thead>
          <tr className="border-b text-left">
            <th className="p-2">Tên</th>
            <th>Giá</th>
            <th>Thể loại</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {books.map(b => (
            <tr key={b._id} className="border-t">

              <td className="p-2">{b.title}</td>
              <td>{b.price}</td>
              <td>{b.category?.name}</td>

              <td>
                <button
                  onClick={() => handleEdit(b)}
                  className="text-blue-600"
                >
                  Sửa
                </button>
                /
                <button
                  onClick={() => handleDelete(b._id)}
                  className="text-red-500"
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

export default AdminProducts