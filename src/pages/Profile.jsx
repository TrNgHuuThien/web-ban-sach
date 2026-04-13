function Profile() {
    return (
      <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
        <h2 className="font-bold text-lg mb-4">Hồ sơ</h2>
  
        <input className="input" placeholder="Tên" />
        <input className="input mt-3" placeholder="SĐT" />
        <input className="input mt-3" placeholder="Địa chỉ" />
  
        <button className="btn mt-4 w-full">Lưu</button>
      </div>
    )
  }
  
  export default Profile