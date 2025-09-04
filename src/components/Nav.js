/*
export default function Nav() {
  return (
    <nav style={{ background: "#61dafb", padding: "1rem" }}>
      <ul style={{ listStyle: "none", display: "flex", gap: "1rem" }}>
        <li><a href="#home">Início</a></li>
        <li><a href="#sobre">Sobre</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </nav>
  );
}
*/
import './Nav.css';

export default function Nav() {
  return (
    <nav className="nav">
      <ul className="nav-list">
        <li><a href="#home">Início</a></li>
        <li><a href="#sobre">Sobre</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </nav>
  );
}