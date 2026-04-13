import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Home from "./pages/Home"
import Products from "./pages/Products"
import ProductDetail from "./pages/ProductDetail"
import Cart from "./pages/Cart"
import Auth from "./pages/Auth"
import Footer from "./components/Footer"
import AdminLayout from "./pages/admin/AdminLayout"
import AdminProducts from "./pages/admin/AdminProducts"
import Dashboard from "./pages/admin/Dashboard"
import AdminUsers from "./pages/admin/AdminUsers"
import AdminOrders from "./pages/admin/AdminOrders"
import Checkout from "./pages/Checkout"
import ScrollToTopButton from "./components/ScrollToTopButton"
import Voucher from "./pages/Voucher"
import VoucherDetail from "./pages/VoucherDetail"

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className="flex-grow">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        <Route path="/voucher" element={<Voucher />} />
        <Route path="/voucher/:id" element={<VoucherDetail />} />
      </Routes>
      </div>

      <Footer />

      <ScrollToTopButton />
    </div>
  )
}

export default App