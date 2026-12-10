import { useEffect, useState } from "react";
import "../styles/Search.css";

const API_URL = "/api/sneakers";

function Search() {
  const [sneakers, setSneakers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // GET all sneakers once
  useEffect(() => {
    const getSneakers = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setSneakers(data);
      } catch (error) {
        console.error("Error fetching sneakers:", error);
      }
    };
    getSneakers();
  }, []);

  // Filter the list based on the search term
  const results = sneakers.filter((sneaker) => {
    const text = `${sneaker.brand} ${sneaker.model}`.toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="search-container">
      <h1>Search Sneakers</h1>

      <input
        className="search-bar"
        placeholder="Search by brand or model..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <p className="small">{results.length} result(s)</p>

      <div className="sneaker-list">
        {results.map((sneaker) => (
          <div className="card" key={sneaker._id}>
            <span className="brand">{sneaker.brand}</span>
            <h3>{sneaker.model}</h3>
            <p className="price">${sneaker.retail_price}</p>
            <p className="small">ID #{sneaker.sneaker_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
