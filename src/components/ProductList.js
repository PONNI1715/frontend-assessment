import { useEffect, useState } from "react";
import "./ProductList.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Something went wrong");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div className="product-container">
  <h2>Products</h2>

  <div className="product-grid">
    {products.map((p) => (
      <div key={p.id} className="product-card">
        <img src={p.image} alt={p.title} className="product-image" />
        <h4>{p.title}</h4>
        <p>₹ {p.price}</p>
      </div>
    ))}
  </div>
</div>
  );
}


export default ProductList;