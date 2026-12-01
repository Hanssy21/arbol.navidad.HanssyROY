
import React from 'react';

import ChristmasTree from './components/ChristmasTree';
import ChristmasLights from './components/ChristmasLights';
import ChristmasFood from './components/ChristmasFood';
import Messages from './components/Messages';
import Wishes from './components/Wishes';
import Snowfall from './components/Snowfall';

import './App.css';
import './styles/Lights.css';
import './styles/Food.css';
import './styles/Messages.css';
import './styles/Wishes.css';

function App() {
  return (
    <main className="app-container">

      {/* NIEVE ANIMADA */}
      <Snowfall />

      {/* MARCA DE AGUA HANSSY ROY */}
      <div className="watermark">
        HANSSY ROY
      </div>

      {/* PORTADA PRINCIPAL */}
      <header className="hero">

        <div className="hero-stars">
          ✨ ⭐ ✨
        </div>

        <h1>
          🎄 NAVIDAD POR LA VIDA 🎄
        </h1>

        <h2>
          Colombia 🇨🇴 y Venezuela 🇻🇪
        </h2>

        <p className="hero-subtitle">
          Una Navidad de amor, esperanza, unión y respeto.
        </p>

        <div className="author">
          BY HANSSY ROY
        </div>

        <a href="#arbol" className="hero-button">
          ✨ Entrar a la Navidad
        </a>

      </header>

      {/* ARBOL NAVIDEÑO */}
      <div id="arbol">
        <ChristmasTree />
      </div>

      {/* LUCES INTERACTIVAS */}
      <ChristmasLights />

      {/* GASTRONOMIA COLOMBIANA Y VENEZOLANA */}
      <ChristmasFood />

      {/* CAMPAÑA POR LA VIDA */}
      <Messages />

      {/* MURO DE DESEOS 2027 */}
      <Wishes />

      {/* PIE DE PAGINA */}
      <footer className="footer">

        <h2>
          ❤️ NAVIDAD POR LA VIDA ❤️
        </h2>

        <p>
          Que ninguna luz se apague por la violencia.
        </p>

        <p>
          Colombia 🇨🇴 y Venezuela 🇻🇪 unidas por la paz.
        </p>

        <div className="footer-signature">
          DISEÑADO CON AMOR POR HANSSY ROY
        </div>

        <p>
          © 2026 - 2027 | Todos por la vida
        </p>

      </footer>

    </main>
  );
}

export default App;
