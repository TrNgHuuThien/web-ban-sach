import { useState, useEffect } from "react"
import axios from "axios"
import { useNavigate, useLocation } from "react-router-dom"

function SuggestionCard({ book }) {
  return (
    <div className="bg-white border rounded-lg p-3 hover:shadow-lg hover:-translate-y-1 transition flex flex-col h-[300px] relative">

      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
        HOT
      </div>

      <img
        src={book.image}
        className="h-[220px] w-full object-coutin rounded mb-2"
      />

      <p className="text-sm font-medium line-clamp-2 flex-grow">
        {book.title}
      </p>

      <p className="text-red-500 font-bold mt-auto">
        {book.price.toLocaleString()} đ
      </p>

    </div>
  )
}

function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [books, setBooks] = useState([])
  const [showPassword, setShowPassword] = useState(false)

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.pathname === "/register") {
      setIsLogin(false)
    } else {
      setIsLogin(true)
    }
  }, [location])

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
  }, [])

  const suggestedBooks = [...books].sort(() => 0.5 - Math.random())

  const handleSubmit = async () => {
    try {
      if (!isLogin && form.password !== form.confirmPassword) {
        return alert("Mật khẩu không khớp")
      }

      if (isLogin) {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
          email: form.email,
          password: form.password
        })

        localStorage.setItem("token", res.data.token)
        localStorage.setItem("user", JSON.stringify(res.data.user))

        alert("Đăng nhập thành công")
        navigate("/")
      } else {
        await axios.post("http://localhost:5000/api/auth/register", {
          name: form.name,
          email: form.email,
          password: form.password
        })

        alert("Đăng ký thành công")
        setIsLogin(true)
      }
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi")
    }
  }

  const handleForgot = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email: form.email,
        password: form.password
      })
      console.log(res.data)

      alert("Token reset: " + res.data.token)
    } catch {
      alert("Email không tồn tại")
    }
  }

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center">

      <div className="bg-white p-6 rounded-xl shadow w-[500px] mt-10">

        <div className="flex justify-between mb-4">
          <button
            onClick={() => setIsLogin(true)}
            className={`font-bold ${isLogin ? "text-blue-600" : "text-gray-400"}`}
          >
            Đăng nhập
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`font-bold ${!isLogin ? "text-blue-600" : "text-gray-400"}`}
          >
            Đăng ký
          </button>
        </div>

        {!isLogin && (
          <input
            placeholder="Tên"
            className="w-full mb-3 p-3 border rounded bg-white text-black"
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        )}

        <input
          placeholder="Email"
          className="w-full mb-3 p-3 border rounded bg-white text-black"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <div className="relative mb-3">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Mật khẩu"
            className="w-full p-3 border rounded bg-white text-black pr-10"
            onChange={e => setForm({ ...form, password: e.target.value })}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>

        {!isLogin && (
          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            className="w-full mb-3 p-3 border rounded bg-white text-black"
            onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
          />
        )}

        {isLogin && (
          <div
            onClick={handleForgot}
            className="text-sm text-blue-500 cursor-pointer mb-3"
          >
            Quên mật khẩu?
          </div>
        )}

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
        >
          {isLogin ? "Đăng nhập" : "Đăng ký"}
        </button>

      </div>

      <div className="w-full max-w-7xl mt-10 px-4">

        <div className="bg-white p-5 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-4 text-black border-l-4 border-blue-500 pl-2">
            Gợi ý cho bạn
          </h2>

          <div className="grid grid-cols-6 gap-4">

            {suggestedBooks.slice(0, 18).map(book => (
              <SuggestionCard key={book._id} book={book} />
            ))}

          </div>

        </div>

      </div>

    </div>
  )
}

export default Auth