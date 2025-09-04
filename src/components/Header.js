/*
export default function Header() {
  return (
    <header style={{ background: "#282c34", padding: "1rem", color: "white" }}>
      <h1>Meu Site React</h1>
    </header>
  );
}

*/

import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <h1>Meu Site React</h1>
    </header>
  );
}