import { useEffect, useState, useRef } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import BookCard from "../components/BookCard"
import Banner from "../components/Banner"

function Home() {
  const flashRef = useRef(null)
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [time, setTime] = useState(3600)
  const navigate = useNavigate()

  const scrollRefs = useRef({})

  const scroll = (key, dir) => {
    const ref = scrollRefs.current[key]
    if (!ref) return
    ref.scrollBy({
      left: dir === "left" ? -500 : 500,
      behavior: "smooth"
    })
  }

  const categories = [
    "Văn hóa xã hội",
    "Tình cảm",
    "Thiếu nhi",
    "Khoa học công nghệ",
    "Lịch sử",
    "Truyền cảm hứng",
    "Kinh dị"
  ]

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => {
        setBooks(res.data)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      const ref = flashRef.current
      if (!ref) return
      ref.scrollLeft += 1
      if (ref.scrollLeft >= ref.scrollWidth / 2) {
        ref.scrollLeft = 0
      }
    }, 20)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (t) => {
    const h = Math.floor(t / 3600)
    const m = Math.floor((t % 3600) / 60)
    const s = t % 60
    return [h, m, s].map(v => String(v).padStart(2, "0"))
  }

  if (loading) return <div className="p-10 text-center">Loading...</div>

  return (
    <div className="bg-blue-50 min-h-screen">
      <div className="max-w-[1700px] mx-auto px-4">

        <div className="grid grid-cols-12 gap-4 mt-6 items-stretch">

          <div className="col-span-12 md:col-span-3">
            <div className="bg-blue-500 p-4 rounded-xl text-white shadow h-full flex flex-col justify-start">
              <h2 className="font-bold mb-3">Danh mục</h2>
              {categories.map((cat, i) => (
                <div
                  key={i}
                  onClick={() => navigate(`/products?category=${cat}`)}
                  className="cursor-pointer py-2 hover:bg-blue-400 px-2 rounded"
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <Banner />

            <div className="grid grid-cols-3 gap-4 mt-4">
              {["banner7.jpg","banner5.jpg","banner6.jpg"].map((img,i)=>(
                <img key={i}
                  src={`http://localhost:5000/images/${img}`}
                  className="h-[140px] w-full object-cover rounded-xl"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-blue-600 to-blue-400 p-5 rounded-xl">

          <div className="flex justify-between items-center mb-4 text-white">
            <h2 className="font-bold text-xl">FLASH SALE</h2>

            <div className="flex gap-2">
              {formatTime(time).map((t,i)=>(
                <span key={i} className="bg-white text-blue-600 px-2 py-1 rounded font-bold">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            ref={flashRef}
            className="flex gap-4 overflow-x-scroll no-scrollbar"
          >
            {[...books.slice(0, 12), ...books.slice(0, 12)].map((book, index) => {
              const oldPrice = book.price
              const newPrice = oldPrice * 0.7

              const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100)

              return (
                <div
                  key={index}
                  className="min-w-[180px] bg-white p-3 rounded-xl cursor-pointer hover:shadow-xl relative"
                  onClick={() => navigate(`/products/${book._id}`)}
                >
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded font-bold shadow">
                    -{discount}%
                  </div>

                  <img src={book.image} className="h-32 mx-auto object-contain"/>

                  <p className="text-sm mt-2 line-clamp-2">
                    {book.title}
                  </p>

                  <p className="text-red-500 font-bold">
                    {newPrice.toLocaleString()} đ
                  </p>

                  <p className="text-gray-400 line-through text-xs">
                    {oldPrice.toLocaleString()} đ
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow mt-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-black">
            Gift Card
          </h2>

          <div className="relative">
            <button 
              onClick={() => scroll("voucher", "left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow z-10"
            >
              ◀
            </button>

            <div 
              ref={el => (scrollRefs.current["voucher"] = el)}
              className="flex gap-4 overflow-x-auto no-scrollbar"
            >
              {[
                "voucher1.jpg", 
                "voucher2.jpg",
                "voucher3.jpg",
                "voucher4.jpg",
                "voucher5.jpg"
              ].map((img, i) => (
                <div 
                  key={i}
                  onClick={() => navigate("/voucher")}
                  className="min-w-[280px] h-[160px] flex-shrink-0 cursor-pointer rounded-xl overflow-hidden shadow hover:scale-105 transition duration-300"
                >
                  <img 
                    src={`http://localhost:5000/images/${img}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "http://localhost:5000/images/banner1.jpg"
                    }}
                  />
                </div> 
              ))}

            </div>

            <button 
              onClick={() => scroll("voucher", "right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow"
            >
              ▶
            </button>

          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow mt-6">

          <div className="flex justify-between mb-4">
            <h2 className="font-bold text-lg text-black"> Sách bán chạy</h2>
            <span onClick={() => navigate("/products")} className="text-blue-500 cursor-pointer">
              Xem tất cả
            </span>
          </div>

          <div className="relative">

            <button
              onClick={() => scroll("best", "left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow z-10"
            >
              ◀
            </button>

            <div
              ref={el => (scrollRefs.current["best"] = el)}
              className="flex gap-4 overflow-hidden"
            >
              {books.slice(0, 5).map(book => (
                <div key={book._id} className="min-w-[180px]">
                  <BookCard book={book}/>
                </div>
              ))}
              </div>

            <button
              onClick={() => scroll("best", "right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow"
            >
              ▶
            </button>

          </div>
        </div>

        {categories.map(cat => (
          <div key={cat} className="bg-white p-5 rounded-xl shadow mt-6">

            <div className="flex justify-between mb-4">
              <h2 className="font-semibold text-black">{cat}</h2>
              <span
                onClick={()=>navigate(`/products?category=${cat}`)}
                className="text-blue-500 cursor-pointer"
              >
                Xem thêm
              </span>
            </div>

            <div className="relative">

              <button
                onClick={() => scroll(cat, "left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow z-10"
              >
                ◀
              </button>

              <div
                ref={el => (scrollRefs.current[cat] = el)}
                className="flex gap-4 overflow-hidden"
              >
                {books
                  .filter(b => b.category?.name === cat)
                  .slice(0, 5)
                  .map(book=>(
                    <div key={book._id} className="w-1/5">
                        <BookCard book={book}/>
                    </div>
                  ))}
              </div>

              <button
                onClick={() => scroll(cat, "right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow"
              >
                ▶
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home