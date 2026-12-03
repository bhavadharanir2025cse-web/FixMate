import { useEffect, useState } from "react";
import { api, getApiError } from "./api";

const emptyProduct = {
  productName: "",
  brand: "",
  modelNumber: "",
  serialNumber: "",
  purchaseDate: "",
  warrantyStatus: "Unknown",
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    api.get("/products")
      .then(({ data }) => {
        if (!Array.isArray(data.products)) {
          throw new Error("The products response from the server is invalid.");
        }
        if (!cancelled) setProducts(data.products);
      })
      .catch((requestError) => {
        if (!cancelled) setError(getApiError(requestError, "Could not load products."));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const { data } = await api.post("/products", {
        ...form,
        productName: form.productName.trim(),
        brand: form.brand.trim(),
        modelNumber: form.modelNumber.trim(),
        serialNumber: form.serialNumber.trim(),
        purchaseDate: form.purchaseDate || undefined,
      });

      if (!data.product) {
        throw new Error("The product response from the server is invalid.");
      }

      setProducts((currentProducts) => [data.product, ...currentProducts]);
      setForm(emptyProduct);
      setMessage("Device registered successfully.");
    } catch (requestError) {
      setError(getApiError(requestError, "Could not register this device."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-content">
      <header className="page-heading">
        <div>
          <p className="brand-eyebrow">DEVICES</p>
          <h1>My Devices</h1>
          <p className="muted-copy">Register and view devices linked to your account.</p>
        </div>
        {!loading && !error && <span className="count-badge">{products.length} devices</span>}
      </header>

      {error && <div className="notice notice-error" role="alert">{error}</div>}
      {message && <div className="notice notice-success" role="status">{message}</div>}

      <section className="panel">
        <div className="panel-heading">
          <h2>Register a device</h2>
          <p>Device name, brand, and serial number are required.</p>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Device name *</span>
            <input
              value={form.productName}
              onChange={(event) => setForm({ ...form, productName: event.target.value })}
              required
            />
          </label>
          <label className="form-field">
            <span>Brand *</span>
            <input
              value={form.brand}
              onChange={(event) => setForm({ ...form, brand: event.target.value })}
              required
            />
          </label>
          <label className="form-field">
            <span>Model number</span>
            <input
              value={form.modelNumber}
              onChange={(event) => setForm({ ...form, modelNumber: event.target.value })}
            />
          </label>
          <label className="form-field">
            <span>Serial number *</span>
            <input
              value={form.serialNumber}
              onChange={(event) => setForm({ ...form, serialNumber: event.target.value })}
              required
            />
          </label>
          <label className="form-field">
            <span>Purchase date</span>
            <input
              type="date"
              value={form.purchaseDate}
              onChange={(event) => setForm({ ...form, purchaseDate: event.target.value })}
            />
          </label>
          <label className="form-field">
            <span>Warranty status</span>
            <select
              value={form.warrantyStatus}
              onChange={(event) => setForm({ ...form, warrantyStatus: event.target.value })}
            >
              <option>Unknown</option>
              <option>Under Warranty</option>
              <option>Expired</option>
            </select>
          </label>
          <div className="form-actions">
            <button className="button button-primary" disabled={submitting}>
              {submitting ? "Registering..." : "Register device"}
            </button>
          </div>
        </form>
      </section>

      <section className="products-list">
        <div className="panel-heading">
          <h2>Your devices</h2>
        </div>
        {loading ? (
          <div className="empty-state" role="status">Loading devices...</div>
        ) : error && products.length === 0 ? null : products.length === 0 ? (
          <div className="empty-state">You haven&apos;t registered any devices yet.</div>
        ) : (
          <div className="table-card">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Device</th>
                    <th>Brand / model</th>
                    <th>Serial number</th>
                    <th>Purchase date</th>
                    <th>Warranty</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>{product.productName}</td>
                      <td>{[product.brand, product.modelNumber].filter(Boolean).join(" / ")}</td>
                      <td>{product.serialNumber}</td>
                      <td>
                        {product.purchaseDate
                          ? new Date(product.purchaseDate).toLocaleDateString()
                          : "—"}
                      </td>
                      <td><span className="status-pill">{product.warrantyStatus || "Unknown"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </section>
  );
};

export default Products;
