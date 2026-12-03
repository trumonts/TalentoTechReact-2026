import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section className="success-page">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h2>Producto cargado con éxito</h2>
        <p className="success-id">
          ID de producto: <strong>{id}</strong>
        </p>
        <p className="success-text">
          El producto ya está disponible en Firestore y se muestra en el catálogo de la tienda.
        </p>

        <div className="success-actions">
          <Link className="btn bg-success primary" to="/admin/products/new">
            Cargar otro producto
          </Link>
          <Link className="btn btn-secondary" to="/admin/dashboard">
            Ir al Dashboard
          </Link>
          <Link className="btn bg-primary primary" to={`/product/${id}`}>
            Ver en la tienda
          </Link>
        </div>
      </div>
    </section>
  );
};
