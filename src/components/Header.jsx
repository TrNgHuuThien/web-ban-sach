import { useNavigate } from "react-router-dom"
import SearchBox from "./SearchBox"

function Header() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  return (
    <>
      <div className="bg-blue-600 text-white shadow">

        <div className="max-w-[1400px] mx-auto flex items-center gap-6 px-6 py-4">

          <h1
            className="text-4xl font-extrabold cursor-pointer tracking-wide hover:text-blue-400"
            onClick={() => navigate("/")}
          >
            Retro BookStore
          </h1>

          <div className="flex-1">
            <SearchBox />
          </div>

          <div className="flex gap-6 text-lg items-center">

            <span
              onClick={() => navigate("/cart")}
              className="cursor-pointer hover:underline hover:text-blue-400"
            >
              Giỏ hàng
            </span>

            {!user && (
              <>
                <span
                  onClick={() => navigate("/login")}
                  className="cursor-pointer hover:underline"
                >
                  Đăng nhập
                </span>

                <span
                  onClick={() => navigate("/register")}
                  className="cursor-pointer hover:underline"
                >
                  Đăng ký
                </span>
              </>
            )}

            {user && user.role === "user" && (
              <>
                <span className="text-white font-bold">
                  {user.name}
                </span>

                <span
                  onClick={() => {
                    localStorage.removeItem("user")
                    localStorage.removeItem("token")
                    window.location.href = "/"
                  }}
                  className="cursor-pointer text-red-500 font-bold"
                >
                  Đăng xuất
                </span>
              </>
            )}

            {user && user.role === "admin" && (
              <>
                <span
                  onClick={() => navigate("/admin")}
                  className="cursor-pointer text-white font-bold"
                >
                  Admin
                </span>

                <span
                  onClick={() => {
                    localStorage.removeItem("user")
                    localStorage.removeItem("token")
                    window.location.href = "/"
                  }}
                  className="cursor-pointer text-red-500 font-bold"
                >
                  Đăng xuất
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div
        onClick={() => navigate("/products")}
        className="w-full bg-blue-600 flex justify-center"
      >
        <img
          src="http://localhost:5000/images/banner8.jpg"
          className="w-full h-[300px]" />
      </div>
    </>
  )
}

export default Header