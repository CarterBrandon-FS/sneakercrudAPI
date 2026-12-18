import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.js";
import Footer from "./components/Footer.js";

import Dashboard from "./pages/Dashboard.js";
import Home from "./pages/Home.js";
import Search from "./pages/Search.js";
import Landing from "./pages/Landing.js";

// STYLES IMPORTS
import "./styles/Dashboard.css";
import "./styles/Home.css";
import "./styles/Search.css";
import "./styles/Landing.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/home" element={<Home />} />
          <Route path="search" element={<Search />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
