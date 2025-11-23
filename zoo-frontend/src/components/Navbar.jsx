import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-logo">Zoológico</Link>
      </div>

      <div className="nav-right">
        <Link to="/animals" className="nav-item">Animais</Link>
        <Link to="/care" className="nav-item">Cuidados</Link>
        <Link to="/animals/create" className="nav-button">+ Animal</Link>
        <Link to="/care/create" className="nav-button">+ Cuidado</Link>
      </div>
    </nav>
  );
}
