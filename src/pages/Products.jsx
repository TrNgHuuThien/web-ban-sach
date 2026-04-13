import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate, useLocation } from "react-router-dom"
import BookCard from "../components/BookCard"

function Products() {
  const [books, setBooks] = useState([])
  const [filtered, setFiltered] = useState([])
  const [sort, setSort] = useState("")
  const [filterType, setFilterType] = useState("")

  const [suggestView, setSuggestView] = useState(5)

  const navigate = useNavigate()
  const location = useLocation()

  const query = new URLSearchParams(location.search)
  const keyword = query.get("keyword")
  const category = query.get("category")

  useEffect(() => {
    axios.get(`http://localhost:5000/api/books?keyword=${keyword || ""}`)
      .then(res => {
        setBooks(res.data)
      })
  }, [keyword])

  useEffect(() => {
    let data = [...books]

    if (category) {
      data = data.filter(b => b.category?.name === category)
    }

    if (sort === "low") {
      data.sort((a, b) => a.price - b.price)
    }

    if (sort === "high") {
      data.sort((a, b) => b.price - a.price)
    }

    if (filterType === "bestseller") {
      data = data.slice(0, 10)
    }

    if (filterType === "new") {
      data = data.slice(-10)
    }

    if (filterType === "sale") {
      data = data.filter(b => b.oldPrice && b.oldPrice > b.price)
    }

    setFiltered(data)
  }, [books, category, sort, filterType])

  return (
    <div className="bg-blue-50 min-h-screen">

      <div className="max-w-[1700px] mx-auto px-4 mt-6">

        <div className="grid grid-cols-12 gap-5">

          <div className="col-span-3">

            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-bold text-lg mb-3 text-blue-500">
                Bộ lọc
              </h2>

              <div className="space-y-2">
                <p onClick={() => setSort("low")} className="cursor-pointer hover:text-blue-600">
                  Giá thấp → cao
                </p>

                <p onClick={() => setSort("high")} className="cursor-pointer hover:text-blue-600">
                  Giá cao → thấp
                </p>

                <p onClick={() => setSort("")} className="cursor-pointer hover:text-blue-600">
                  Mặc định
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-9">

            <div className="mb-5">
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
                className="w-full h-[180px] object-cover rounded-xl"
              />
            </div>

            <div className="bg-white p-4 rounded-xl shadow mb-4 flex justify-between items-center">
              <h2 className="font-bold text-lg text-blue-500">
                {category ? `Danh mục: ${category}` : "Tất cả sản phẩm"}
              </h2>

              <span className="text-gray-500 text-sm">
                {filtered.length} sản phẩm
              </span>
            </div>

            <div className="grid grid-cols-4 gap-4">

              {filtered.length > 0 ? (
                filtered.map(book => (
                  <div key={book._id} className="hover:scale-105 transition">
                    <BookCard book={book} />
                  </div>
                ))
              ) : (
                <p className="col-span-4 text-center text-gray-500 mt-10">
                  Không có sản phẩm
                </p>
              )}

            </div>

            <div className="mt-10 bg-white p-5 rounded-xl shadow">

              <h2 className="text-xl font-bold mb-4 text-blue-500 border-l-4 border-blue-500 pl-2">
                Có thể bạn sẽ thích
              </h2>

              <div className="grid grid-cols-5 gap-4">

                {books.slice(0, suggestView).map(item => (
                  <div
                    key={item._id}
                    onClick={() => navigate(`/products/${item._id}`)}
                    className="cursor-pointer border p-3 rounded hover:shadow-lg transition hover:-translate-y-1"
                  >
                    <img
                      src={item.image}
                      className="h-40 mx-auto object-cover"
                    />

                    <p className="text-sm mt-2 line-clamp-2 min-h-[40px]">
                      {item.title}
                    </p>

                    <p className="text-red-500 font-bold">
                      {item.price?.toLocaleString()} đ
                    </p>
                  </div>
                ))}

              </div>

              {suggestView < books.length && (
                <div className="text-center mt-6">
                  <button
                    onClick={() => setSuggestView(prev => prev + 5)}
                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Xem thêm
                  </button>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Products