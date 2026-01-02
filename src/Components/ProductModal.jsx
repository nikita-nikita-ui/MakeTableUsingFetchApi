import { useState } from "react";
import "./ProductModal.css";

function EditProductsModal({ products, onClose, onSave }) {
  // local editable copy of products
  const [editedProducts, setEditedProducts] = useState(products);

  // handle input change
  const handleChange = (index, field, value) => {
    const updated = [...editedProducts];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setEditedProducts(updated);
  };

  // submit updated data
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(editedProducts); // send back to App.jsx
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ width: "80%", maxHeight: "80vh", overflowY: "auto" }}>
        <h2>Edit Products</h2>

        <form onSubmit={handleSubmit}>
          <table style={{ width: "100%", marginTop: "15px" }}>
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
              {editedProducts.map((product, index) => (
                <tr key={product.id}>
                  <td>{product.id}</td>

                  <td>
                    <input
                      value={product.title}
                      onChange={(e) =>
                        handleChange(index, "title", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={product.price}
                      onChange={(e) =>
                        handleChange(index, "price", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={product.discountPercentage}
                      onChange={(e) =>
                        handleChange(index, "discountPercentage", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={product.rating}
                      onChange={(e) =>
                        handleChange(index, "rating", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={product.stock}
                      onChange={(e) =>
                        handleChange(index, "stock", e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Buttons */}
          <div style={{ marginTop: "20px", textAlign: "right" }}>
            <button type="button" onClick={onClose} style={{ marginRight: "10px" }}>
              Cancel
            </button>
            <button type="submit">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProductsModal;
