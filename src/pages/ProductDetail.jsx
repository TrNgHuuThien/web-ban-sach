import { useEffect, useState } from "react"
import axios from "axios"
import { useParams, useNavigate } from "react-router-dom"
import SuggestionCard from "../components/SuggestionCard"

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [book, setBook] = useState(null)
  const [related, setRelated] = useState([])
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {

    axios.get(`http://localhost:5000/api/books/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.log(err))


    axios.get("http://localhost:5000/api/books")
      .then(res => {
        const filtered = res.data.filter(b => b._id !== id)
        setRelated(filtered)
      })

  }, [id])

  const handleBuyNow = async () => {
    try {
      const token = localStorage.getItem("token")

      if (!token) {
        alert("Bạn cần đăng nhập!")
        return navigate("/login")
      }

      await axios.post(
        "http://localhost:5000/api/cart",
        {
          bookId: id,
          quantity: 1
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      alert("Đã thêm vào giỏ hàng")
      navigate("/")

    } catch (err) {
      console.log(err)
      alert("Lỗi mua hàng")
    }
  }

  if (!book) return <p className="text-center mt-10">Loading...</p>

  return (
    <div className="max-w-[1700px] mx-auto p-6 space-y-8 ">

      <button
        onClick={() => navigate("/")}
        className="text-blue-600 hover:underline"
      >
        ← Quay về trang chủ
      </button>

      <div className="bg-white p-6 rounded shadow grid grid-cols-2 gap-8">

        <div className="overflow-hidden rounded">
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-[400px] object-contain transition duration-300 hover:scale-110"
          />
        </div>

        <div>

          <h1 className="text-3xl font-bold text-black mb-2">
            {book.title}
          </h1>

          <div className="text-yellow-400 mb-2">
            ★★★★☆
            <span className="text-gray-500 ml-2 text-sm">(120 đánh giá)</span>
          </div>

          <p className="text-red-500 text-2xl font-semibold mb-4">
            {book.price?.toLocaleString()} đ
          </p>

          <p className="text-sm text-gray-500 mb-2">
            Còn lại: {book.stock}
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            {book.description}
          </p>

          <div className="flex items-center gap-4 mb-4">

            <span className="font-semibold">Số lượng:</span>

            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="px-3 py-1 bg-gray-200 rounded"
              >
              -
            </button>

            <span className="text-lg font-bold">{quantity}</span>

            <button
              onClick={() => setQuantity(q => q + 1)}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              +
            </button>

          </div>

          <button
            disabled={book.stock === 0}
            onClick={handleBuyNow}
            className={`text-white px-6 py-3 rounded ${
              book.stock === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover: bg-blue-700"
            }`}
          >
            {book.stock === 0 ? "Hết hàng" : "Thêm vào giỏ hàng"}
          </button>

        </div>

      </div>

      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-xl font-bold mb-4 text-black">
          Gợi ý cho bạn
        </h2>

        <div className="grid grid-cols-5 gap-4">
          {related.slice(0, 15).map(item => (
            <SuggestionCard 
              key={item._id}
              book={item}
              onClick={() => navigate(`/products/${item._id}`)}
            />
          ))}
        </div>

      </div>

    </div>
  )
}

export default ProductDetail