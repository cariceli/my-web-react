import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '@/pages/Login'
import DashboardLayout from '@/layouts/DashboardLayout'
import ProductList from '@/pages/ProductList'
import ProductDetail from '@/pages/ProductDetail'
import OrderManage from '@/pages/OrderManage'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/product" replace />} />
          <Route path="product" element={<ProductList />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="order" element={<OrderManage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
