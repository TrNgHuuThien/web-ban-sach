import { useNavigate } from "react-router-dom"

function BookCard({ book }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/products/${book._id}`)}
      className="cursor-pointer bg-white p-3 rounded shadow hover:shadow-lg transition hover:scale-105 flex flex-col h-full"
    >

      <img
        src={book.image}
        alt={book.title}
        className="w-full h-[180px] object-contain"
      />

      <p className="mt-2 text-sm line-clamp-2 flex-grow">
        {book.title}
      </p>

      <p className="text-red-500 font-bold">
        {book.price?.toLocaleString()} đ
      </p>

      {book.oldPrice && (
        <p className="text-gray-400 line-through text-sm h-[20px]">
          {book.oldPrice.toLocaleString()} đ
        </p>
      )}
    </div>
  )
}

export default BookCard