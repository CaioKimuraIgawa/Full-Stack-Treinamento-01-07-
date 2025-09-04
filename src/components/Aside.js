/*export default function Aside() {

  return (
    <aside style={{ background: "#f4f4f4", padding: "1rem" }}>
      <h3>Barra Lateral</h3>
      <p>Links, anúncios ou informações extras podem ficar aqui.</p>
    </aside>
  );
}
*/

import './Aside.css';

export default function Aside() {
  return (
    <aside className="aside">
      <h3>Barra Lateral</h3>
      <p>Links extras...</p>
    </aside>
  );
}