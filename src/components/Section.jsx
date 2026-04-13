import BookCard from "./BookCard"

function Section({ title, books }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-6">

      <div className="flex justify-between mb-4">
        <h2 className="font-bold text-blue-600">{title}</h2>
        <span className="text-sm cursor-pointer">Xem tất cả →</span>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {books.map(b => (
          <BookCard key={b._id} book={b} />
        ))}
      </div>

    </div>
  )
}

export default Section