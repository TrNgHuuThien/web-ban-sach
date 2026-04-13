import { FaFacebook, FaInstagram } from "react-icons/fa"
import { FaI } from "react-icons/fa6"


function Footer() {
  return (
    <div className="bg-gray-900 text-white mt-10">

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-4 gap-8">

        <div>
          <h2 className="text-xl font-bold mb-3">Retro BookStore</h2>
          <p className="text-gray-400 text-sm">
            Website bán sách online hiện đại, đa dạng thể loại.
            Mang tri thức đến gần hơn với bạn.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Tài Khoản</h3>
          
          <ul className="space-y-2">
            <li 
              className="cursor-pointer hover:text-blue-400"
              onClick={() => window.location.href = "/login"}
            >
              Đăng Nhập
            </li>

            <li 
              className="cursor-pointer hover:text-blue-400"
              onClick={() => window.location.href = "/login"}
            >
              Đăng Ký Mới
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Hỗ trợ</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>📞 0765 169 999</li>
            <li>📧 RetroBook@gmail.com</li>
            <li>🚚 Giao hàng toàn quốc</li>
            <li>🔁 Đổi trả 7 ngày</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Kết nối</h3>

          <div className="flex gap-4 mt-4">
            <a 
              href ="#"
              className="bg-white text-blue-600 p-2 rounded-full hover:scale-110 transition"
            >
              <FaFacebook />
            </a>
            <a 
              href ="#"
              className="bg-white text-blue-600 p-2 rounded-full hover:scale-110 transition"
            >
              <FaInstagram />
            </a>
          </div>

          <p className="text-gray-400 text-sm mt-4">
            Theo dõi chúng tôi để cập nhật sách mới mỗi ngày.
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 text-sm border-t border-gray-700 py-4">
        Cảm ơn bạn đã tin tưởng chúng tôi.
      </div>

    </div>
  )
}

export default Footer