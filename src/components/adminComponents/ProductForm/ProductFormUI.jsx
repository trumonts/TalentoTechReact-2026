import { Link } from "react-router-dom";

export const ProductFormUI = ({
  product,
  errors,
  loading,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  return (
    <section className="product-form-section">
      <form className="product-form" onSubmit={onSubmit}>
        <h2>Agregar nuevo producto</h2>

        <div className="form-field">
          <label htmlFor="product-name">Nombre:</label>
          <input
            id="product-name"
            type="text"
            name="name"
            placeholder="Ej: Sérum Hidratante Hyalu-Deep"
            value={product.name}
            onChange={onChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="product-price">Precio:</label>
          <input
            id="product-price"
            type="number"
            name="price"
            placeholder="Ej: 18500"
            value={product.price}
            onChange={onChange}
            min="0"
          />
          {errors.price && <p className="error">{errors.price}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="product-category">Categoría:</label>
          <select
            id="product-category"
            name="category"
            value={product.category}
            onChange={onChange}
          >
            <option value="">Selecciona una categoría</option>
            <option value="kits">Kits Completos</option>
            <option value="cremas">Cremas &amp; Tratamientos</option>
          </select>
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="product-description">Descripción:</label>
          <textarea
            id="product-description"
            name="description"
            rows="4"
            placeholder="Describe los beneficios e ingredientes activos del producto..."
            value={product.description}
            onChange={onChange}
          />
          {errors.description && <p className="error">{errors.description}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="product-file">Imagen:</label>
          <input
            id="product-file"
            type="file"
            accept="image/*"
            onChange={onFileChange}
          />
          {errors.file && <p className="error">{errors.file}</p>}
        </div>

        {errors.general && <p className="error error-general">{errors.general}</p>}

        <div className="form-actions">
          <button className="btn bg-primary primary" type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar producto"}
          </button>
          <Link className="btn btn-secondary" to="/admin/dashboard">
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  );
};
