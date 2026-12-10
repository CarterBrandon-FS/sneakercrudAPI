import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        SNEAKERS-<span className="neon-yellow">R</span>-US
      </div>
      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact Us</Link>
      </div>
    </footer>
  );
}

export default Footer;
