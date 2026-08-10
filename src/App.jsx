import React from 'react';
import './App.css';
import logo from './assets/vite.svg'; // Substitua pelo caminho da sua logo (ex: './assets/logo.png')
import marceloImg from './assets/marcelo.jpg';

function App() {
  return (
    <div className="app">
      {/* HEADER / NAVEGAÇÃO */}
      <header className="header">
        <div className="logo-container">
          <img src={logo} alt="Ecoclean Logo" className="logo" />
          <span className="brand-name">Ecoclean</span>
        </div>
        <nav className="nav">
          <a href="#sobre">Sobre</a>
          <a href="#equipe">Equipe</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      {/* SEÇÃO SOBRE */}
      <section id="sobre" className="hero-section">
        <div className="hero-content">
          <h1>Lorem Ipsum Dolor Sit Amet</h1>
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </section>

      {/* SEÇÃO EQUIPE */}
      <section id="equipe" className="team-section">
        <h2>Nossa Equipe</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="avatar-wrapper">
              <img src={marceloImg} alt="Foto de Marcelo De Sorte" className="team-avatar" />
            </div>
            <h3>Marcelo De Sorte</h3>
            <p className="role">Fundador & Diretor</p>
            <p className="bio">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO CONTATO */}
      <section id="contato" className="contact-section">
        <h2>Contato</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
        </p>
      </section>
    </div>
  );
}

export default App;