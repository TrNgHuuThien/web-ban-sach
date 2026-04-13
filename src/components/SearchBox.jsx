import { useState } from "react"
import { useNavigate } from "react-router-dom"

function SearchBox() {
  const [keyword, setKeyword] = useState("")
  const navigate = useNavigate()

  const submitHandler = (e) => {
    e.preventDefault()
    if (keyword.trim()) {
      navigate(`/products?keyword=${keyword}`)
    } else {
      navigate("/")
    }
  }

  return (
    <form onSubmit={submitHandler} className="w-full">
      <input
        type="text"
        placeholder="Tìm sách ở đây..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="w-full p-3 rounded-full text-black outline-none text-lg bg-white"
      />
    </form>
  )
}

export default SearchBox