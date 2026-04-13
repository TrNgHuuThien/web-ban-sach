import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import BookCard from "../components/BookCard"

function Voucher() {
  const navigate = useNavigate()
  const [books, setBooks] = useState([])

  const vouchers = [
    {
      id: 1,
      title: "Giảm 50K",
      desc: "Đơn từ 300K",
      img: "voucher1.jpg",
      code: "SALE50"
    },
    {
      id: 2,
      title: "Giảm 100K",
      desc: "Đơn từ 500K",
      img: "voucher2.jpg",
      code: "SALE100"
    },
    {
      id: 3,
      title: "Freeship",
      desc: "Mọi đơn hàng",
      img: "voucher3.jpg",
      code: "SHIPFREE"
    },
    {
      id: 4,
      title: "Giảm 20%",
      desc: "Tối đa 200K",
      img: "voucher4.jpg",
      code: "SALE20"
    },
    {
      id: 5,
      title: "Giảm 30%",
      desc: "Sách hot",
      img: "voucher5.jpg",
      code: "HOT30"
    }
  ]

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
  }, [])

  return (
    <div className="bg-blue-50 min-h-screen">

      <div className="max-w-[1400px] mx-auto px-4 py-6">

        <h1 className="text-2xl font-bold text-blue-600 mb-6">
          🎁 Voucher khuyến mãi
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {vouchers.map(v => (
            <div
              key={v.id}
              onClick={() => navigate(`/voucher/${v.id}`)}
              className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer overflow-hidden"
            >

              <img
                src={`http://localhost:5000/images/${v.img}`}
                className="w-full h-[150px] object-cover"
              />

              <div className="p-4">

                <h3 className="font-bold text-lg text-red-500">
                  {v.title}
                </h3>

                <p className="text-gray-600 text-sm mt-1">
                  {v.desc}
                </p>

                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                    {v.code}
                  </span>

                  <span className="text-sm text-blue-500">
                    Xem →
                  </span>
                </div>

              </div>

            </div>
          ))}

        </div>

        <div className="mt-10 bg-white p-5 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-4 text-blue-500 border-l-4 border-blue-500 pl-2">
            Có thể bạn sẽ thích
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

            {books.slice(0, 18).map(book => (
              <div
                key={book._id}
                onClick={() => navigate(`/products/${book._id}`)}
                className="cursor-pointer border p-3 rounded hover:shadow-lg transition hover:-translate-y-1"
              >
                <img
                  src={book.image}
                  className="h-40 mx-auto object-cover"
                />

                <p className="text-sm mt-2 line-clamp-2 min-h-[40px]">
                  {book.title}
                </p>

                <p className="text-red-500 font-bold">
                  {book.price?.toLocaleString()} đ
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  )
}

export default Voucher