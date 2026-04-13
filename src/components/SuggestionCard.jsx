function SuggestionCard({ book, onClick }) {
    return (
      <div
        onClick={onClick}
        className="bg-white border rounded-lg p-3 hover:shadow-lg hover:-translate-y-1 transition flex flex-col h-[300px] relative cursor-pointer"
      >
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          HOT
        </div>

        <div className="h-[150px] flex items-center justify-center bg-gray-100 rounded mb-2 overflow-hidden">
          <img
            src={book.image}
            className="max-h-full object-contain hover:scale-105 transition"
          />
        </div>
        
        <p className="text-sm font-medium line-clamp-2 flex-grow">
          {book.title}
        </p>

        <p className="text-red-500 font-bold mt-auto">
          {book.price?.toLocaleString()} đ
        </p>
      </div>
    )
  }
  
  export default SuggestionCard