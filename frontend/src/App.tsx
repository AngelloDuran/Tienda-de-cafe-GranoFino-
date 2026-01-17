import { Routes, Route } from "react-router-dom"; // Solo importamos Routes y Route, NO HashRouter
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";

import Checkout from "./routes/Checkout";
import AdminRoute from "./routes/AdminRoute"; 

import Dashboard from "./pages/admin/Dashboard";
import ProductsAdmin from "./pages/admin/ProductsAdmin";
import OrdersAdmin from "./pages/admin/OrdersAdmin";
import UserAdmin from "./pages/admin/UserAdmin";
import AdminLayout from "./components/AdminLayout"; 

function App() {
  return (
    // 🚨 ELIMINAMOS <HashRouter> Y SU CIERRE
    <> 
      <Navbar />
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* Rutas del Panel de Administración (Anidamiento Optimizado) */}
        <Route 
          path="/admin" 
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Dashboard />} /> 
          <Route path="products" element={<ProductsAdmin />} /> 
          <Route path="orders" element={<OrdersAdmin />} />     
          <Route path="users" element={<UserAdmin />} />       
        </Route>

        {/* Opcional: Ruta 404 */}
        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
        
      </Routes>
    </>
    // 🚨 ELIMINAMOS EL CIERRE DE </HashRouter>
  );
}

export default App;