import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ToastProvider } from './contexts/ToastContext'
import Login from './pages/auth/login'
import Home from './pages/home'
import Orders from './pages/orders'
import AllOrders from './pages/all-orders'
import Inventory from './pages/inventory'
import ProtectedRoute from './components/shared/ProtectedRoute'
import Layout from './components/layout/Layout'

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth/login" element={<Login />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Routes>
                    <Route path="/" element={<Navigate to="/home" replace />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/orders/*" element={<Orders />} />
                    <Route path="/all-orders" element={<AllOrders />} />
                    <Route path="/inventory/*" element={<Inventory />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
