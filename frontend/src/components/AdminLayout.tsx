import { Link, Outlet } from "react-router-dom"; // Importar 'Outlet'

export default function AdminLayout() { // 1. Quitar la propiedad { children }
  return (
    <div className="admin-layout-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2 className="admin-sidebar-title">☕ El Grano Fino</h2>

        <nav className="admin-sidebar-nav">
          {/* Usar rutas relativas si es posible, aunque absolutas son seguras */}
          <Link to="/admin" className="admin-sidebar-link">
            📊 Dashboard
          </Link>
          <Link to="/admin/products" className="admin-sidebar-link">
            🛒 Productos
          </Link>
          <Link to="/admin/orders" className="admin-sidebar-link">
            📦 Órdenes
          </Link>
          <Link to="/admin/users" className="admin-sidebar-link">
            👤 Usuarios
          </Link>
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main className="admin-main-content">
        {/* 2. <Outlet /> renderiza el componente que coincida con la ruta hija anidada 
             (Dashboard, ProductsAdmin, OrdersAdmin o UserAdmin) */}
        <Outlet /> 
      </main>
    </div>
  );
}