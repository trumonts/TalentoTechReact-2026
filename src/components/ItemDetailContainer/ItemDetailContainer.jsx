import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productsService";

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [itemDetail, setItemDetail] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setItemDetail(null);
    setLoading(true);
    setError(null);

    const fetchDetail = async () => {
      try {
        const item = await getProductById(id);
        if (item) {
          setItemDetail(item);
        } else {
          setError("El producto seleccionado no existe o no está disponible.");
        }
      } catch (err) {
        console.error(err);
        setError("Error al consultar el producto en Firebase.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) return <p className="loading-state">Cargando información del producto...</p>;
  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "3rem" }}>
        <p className="error-state">{error}</p>
        <Link to="/" className="btn bg-primary primary" style={{ display: "inline-block", marginTop: "1rem" }}>
          Volver a la tienda
        </Link>
      </div>
    );
  }
  if (!itemDetail) return <p className="error-state">Producto no encontrado</p>;

  return (
    <section style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/" style={{ color: "var(--primary)", fontWeight: "600" }}>
          ← Volver a los productos
        </Link>
      </div>
      <h1 style={{ marginBottom: "2rem" }}>Detalle del Producto</h1>
      <ItemDetail item={itemDetail} />
    </section>
  );
};
