import { useEffect, useState } from "react";
import "./App.css";

// ✅ Corrected Path and Filename
// 1. "Components" ka 'C' capital rakhein (jaisa aapke folder ka naam hai)
// 2. File ka naam "ProductModal" rakhein (bina 's' ke)
import EditProductsModal from "./Components/ProductModal"; 

function App() {
  // ✅ Load from localStorage first
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // ✅ Fetch API only if localStorage is empty
  useEffect(() => {
    if (products.length === 0) {
      fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => {
          setProducts(data.products);
          setLoading(false);
        })
        .catch((err) => {
          console.error("API Error:", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  // ✅ Persist updates to localStorage
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("products", JSON.stringify(products));
    }
  }, [products]);

  // ✅ Modal handlers
  const openEditModal = () => setIsEditModalOpen(true);
  const closeEditModal = () => setIsEditModalOpen(false);

  // ✅ Receive updated data from modal
  const handleSaveProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    closeEditModal();
  };

  if (loading) return <h2 style={{ color: "white" }}>Loading...</h2>;

  return (
    <div className="container">
      {/* ===== Header ===== */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Product List</h1>
        <button onClick={openEditModal}>Edit Products</button>
      </div>

      {/* ===== Table ===== */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Discount</th>
            <th>Rating</th>
            <th>Stock</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td>{p.discountPercentage}</td>
              <td>{p.rating}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ===== Edit Modal ===== */}
      {isEditModalOpen && (
        <EditProductsModal
          products={products}
          onClose={closeEditModal}
          onSave={handleSaveProducts}
        />
      )}
    </div>
  );
}

export default App;