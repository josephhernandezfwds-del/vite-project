import "../styles/inicion.css";

export default function Header() {
  const handleClick = () => {
    alert("¡Hiciste clic en el botón!");
  };

  return (
    <header className="header">
      <button className="menu-btn" onClick={handleClick}>
        ☰
      </button>
    </header>
  );
}

