import { useState } from "react";
import "../styles/ajustes.css";
import "../pages/Inicion"
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="header">
      <button className="menu-btn" onClick={toggleMenu}>
        ☰
      </button>

      <nav>
        <button className="close-btn" onClick={closeMenu}>×</button>
        <ul>
          <li onClick={closeMenu}>Inicio</li>
          <li onClick={closeMenu}>Servicios</li>
          <li onClick={closeMenu}>Contacto</li>
        </ul>
      </nav>
          {isOpen && <div className="overlay" onClick={closeMenu}></div>}
    </header>
  );
}
///hacer el get