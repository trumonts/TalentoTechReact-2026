import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "./Dashboard.css";

export const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h2>Panel de administración</h2>
          {user?.email && (
            <p className="dashboard-user">Sesión iniciada como: {user.email}</p>
          )}
        </div>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="dashboard-actions">
        <h3>Acciones rápidas</h3>

        <div className="actions-grid">
          <Link to="/admin/products/new" className="action-card">
            <span className="action-icon">➕</span>
            <span>Cargar producto</span>
          </Link>

          <Link to="#" className="action-card disabled" onClick={(e) => e.preventDefault()}>
            <span className="action-icon">✏️</span>
            <span>Modificar (próximamente)</span>
          </Link>

          <Link to="#" className="action-card disabled" onClick={(e) => e.preventDefault()}>
            <span className="action-icon">🗑️</span>
            <span>Eliminar (próximamente)</span>
          </Link>
        </div>
      </section>

      <section className="dashboard-help">
        <h3>Ayuda</h3>
        <p>
          Desde este panel puedes dar de alta nuevos productos de skincare en Serenah. Al guardarlos,
          aparecerán automáticamente en el catálogo público conectado a Firebase.
        </p>
      </section>
    </div>
  );
};
