
import React, { useState } from "react";
import "./themes.css";

export default function App() {
  const [theme, setTheme] = useState("roxo");

  return (
    <div className={`theme-${theme} app`}>
      <header>
        <h1>Igreja São Paulo Apóstolo</h1>
        <p>Continental 2 • Guarulhos - SP</p>
      </header>

      <nav>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="roxo">Roxo (Advento/Quaresma)</option>
          <option value="verde">Verde (Tempo Comum)</option>
          <option value="vermelho">Vermelho (Mártires/Espírito Santo)</option>
          <option value="branco">Branco (Festas do Senhor)</option>
        </select>
      </nav>

      <main>
        <section>
          <h2>Avisos de Missas</h2>
          <p>Conteúdo demonstrativo.</p>
        </section>

        <section>
          <h2>Galeria</h2>
        </section>

        <section>
          <h2>Eventos</h2>
        </section>

        <section>
          <h2>Depoimentos</h2>
        </section>
      </main>

      <footer>
        © 2025 Igreja São Paulo Apóstolo
      </footer>
    </div>
  );
}
