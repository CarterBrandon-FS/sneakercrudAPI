import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const API_URL = "/api/sneakers";

function Home() {
  const [sneakers, setSneakers] = useState([]);

  // GET all sneakers so we can show a quick count
  useEffect(() => {
    const getSneakers = async () => {
      const response = await fetch(API_URL);
      const data = await response.json();
      setSneakers(data);
    };
    getSneakers();
  }, []);

  return (
    <div className="home">
      <h1>
        Welcome to your <span className="neon-yellow">Sneaker Vault</span>
      </h1>
      <p>Keep track of every pair in your collection.</p>

      <div className="stats">
        <div className="stat">
          <h2>{sneakers.length}</h2>
          <p>Pairs in the vault</p>
        </div>
      </div>

      <Link to="/dashboard" className="btn">
        Go to Dashboard
      </Link>
      <Link to="/search" className="btn outline">
        Search Sneakers
      </Link>
    </div>
  );
}

export default Home;
