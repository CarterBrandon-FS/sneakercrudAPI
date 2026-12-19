import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.js";
import Footer from "./components/Footer.js";

import Dashboard from "./pages/Dashboard.js";
import Home from "./pages/Home.js";
import Search from "./pages/Search.js";
import Landing from "./pages/Landing.js";
import Signup from "./pages/Signup.js";
import Login from "./pages/Login.js";
import About from "./pages/About.js";
import Contact from "./pages/Contact.js";

// STYLES IMPORTS
import "./styles/Dashboard.css";
import "./styles/Home.css";
import "./styles/Search.css";
import "./styles/Landing.css";
import "./styles/Signup.css";
import "./styles/Login.css";
import "./styles/About.css";
import "./styles/Contact.css";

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
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
