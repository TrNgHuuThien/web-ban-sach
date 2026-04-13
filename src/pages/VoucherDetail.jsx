import { useParams, useNavigate } from "react-router-dom"

function VoucherDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const vouchers = [
    {
      id: 1,
      title: "Giảm 50K",
      desc: "Áp dụng cho đơn từ 300K",
      img: "voucher1.jpg",
      code: "SALE50",
      detail: "Giảm trực tiếp 50.000đ cho đơn hàng đủ điều kiện."
    },
    {
      id: 2,
      title: "Giảm 100K",
      desc: "Đơn từ 500K",
      img: "voucher2.jpg",
      code: "SALE100",
      detail: "Giảm 100.000đ cho các đơn hàng lớn."
    },
    {
      id: 3,
      title: "Freeship",
      desc: "Miễn phí vận chuyển",
      img: "voucher3.jpg",
      code: "SHIPFREE",
      detail: "Áp dụng toàn quốc."
    },
    {
      id: 4,
      title: "Giảm 20%",
      desc: "Tối đa 200K",
      img: "voucher4.jpg",
      code: "SALE20",
      detail: "Giảm theo % cho nhiều sản phẩm."
    }
  ]

  const voucher = vouchers.find(v => v.id === Number(id))

  if (!voucher) {
    return <div className="p-10">Không tìm thấy voucher</div>
  }

  return (
    <div className="bg-blue-50 min-h-screen">

      <div className="max-w-[1200px] mx-auto px-4 py-6">

        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-blue-500"
        >
          ← Quay lại
        </button>

        <div className="bg-white p-6 rounded-xl shadow grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* image */}
          <div>
            <img
              src={`http://localhost:5000/images/${voucher.img}`}
              className="w-full h-[300px] object-cover rounded"
            />
          </div>

          {/* info */}
          <div>

            <h1 className="text-2xl font-bold text-red-500">
              {voucher.title}
            </h1>

            <p className="text-gray-600 mt-2">
              {voucher.desc}
            </p>

            <div className="mt-4 p-3 bg-blue-100 rounded">
              <p className="text-sm text-blue-600">
                Mã: <b>{voucher.code}</b>
              </p>
            </div>

            <p className="mt-4 text-gray-700">
              {voucher.detail}
            </p>

            <button
              className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Lưu voucher
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default VoucherDetail