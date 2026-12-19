import { useState, useEffect } from "react";
import "../styles/Dashboard.css";

function Dashboard() {
  const [sneakers, setSneakers] = useState([]);
  const [formData, setFormData] = useState({
    sneaker_id: "",
    brand: "",
    model: "",
    retail_price: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  // Use the proxy in reactjs/package.json
  const API_URL = "/api/sneakers";

  const authHeaders = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: token } : {};
  };

  useEffect(() => {
    fetchSneakers();
  }, []);

  const fetchSneakers = async () => {
    try {
      console.log("Fetching all sneakers from the API...");
      const res = await fetch(API_URL, {
        headers: authHeaders(),
      });

      if (!res.ok) {
        setError("You must be logged in to view sneakers");
        return;
      }

      const data = await res.json();
      console.log("Data received from database:", data);
      setSneakers(data);
    } catch (err) {
      console.error("Error fetching sneakers:", err);
      setError("Failed to fetch sneakers");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const headers = {
        "Content-Type": "application/json",
        ...authHeaders(),
      };

      if (editingId) {
        console.log(`Updating sneaker ID: ${editingId} with data:`, formData);
        await fetch(`${API_URL}/${editingId}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify(formData),
        });
        console.log("Sneaker updated successfully!");
      } else {
        console.log("Creating new sneaker with data:", formData);
        await fetch(API_URL, {
          method: "POST",
          headers,
          body: JSON.stringify(formData),
        });
        console.log("Sneaker created successfully!");
      }

      setFormData({ sneaker_id: "", brand: "", model: "", retail_price: "" });
      setEditingId(null);
      fetchSneakers();
    } catch (err) {
      console.error("Error saving sneaker:", err);
      setError("Failed to save sneaker");
    }
  };

  const handleDelete = async (id) => {
    try {
      console.log(`Deleting sneaker with ID: ${id}`);
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      console.log("Sneaker deleted successfully!");
      fetchSneakers();
    } catch (err) {
      console.error("Error deleting sneaker:", err);
      setError("Failed to delete sneaker");
    }
  };

  const handleEdit = (sneaker) => {
    console.log("Editing sneaker:", sneaker);
    setFormData({
      sneaker_id: sneaker.sneaker_id,
      brand: sneaker.brand,
      model: sneaker.model,
      retail_price: sneaker.retail_price,
    });
    setEditingId(sneaker._id);
  };

  return (
    <div className="dashboard-container">
      <h1>Sneaker Dashboard</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} className="sneaker-form">
        <input
          type="number"
          placeholder="ID"
          value={formData.sneaker_id}
          onChange={(e) =>
            setFormData({ ...formData, sneaker_id: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Brand"
          value={formData.brand}
          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Model"
          value={formData.model}
          onChange={(e) => setFormData({ ...formData, model: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          step="0.01"
          value={formData.retail_price}
          onChange={(e) =>
            setFormData({ ...formData, retail_price: e.target.value })
          }
          required
        />

        <button type="submit">{editingId ? "Update" : "Add Sneaker"}</button>

        {editingId && (
          <button
            onClick={() => {
              setEditingId(null);
              setFormData({
                sneaker_id: "",
                brand: "",
                model: "",
                retail_price: "",
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <ul className="sneaker-list">
        {sneakers.map((sneaker) => (
          <li key={sneaker._id} className="sneaker-item">
            <div>
              <strong>
                {sneaker.brand} {sneaker.model}
              </strong>{" "}
              (ID: {sneaker.sneaker_id}) - ${sneaker.retail_price}
            </div>
            <div className="sneaker-actions">
              <button className="btn-edit" onClick={() => handleEdit(sneaker)}>
                Edit
              </button>
              <button
                className="btn-delete"
                onClick={() => handleDelete(sneaker._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
