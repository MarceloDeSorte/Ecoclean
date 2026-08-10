import React from 'react';
import './App.css';
import fotoMarcelo from './assets/marcelo.jpg';

export default function App() {
  const equipe = [
    {
      id: 1,
      nome: 'Marcelo De Sorte',
      cargo: 'Fundador & Diretor',
      foto: fotoMarcelo,
    },
  ];

  return (
    <div className="portfolio">
      <header className="header">
        <h1>Ecoclean</h1>
        <nav>
          <a href="#sobre">Sobre</a>
          <a href="#equipe">Equipe</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Soluções em Limpeza e Sustentabilidade</h2>
        <p>Portfólio Institucional da Ecoclean</p>
      </section>

      <section id="equipe" className="equipe-secao">
        <h2>Nossa Equipe</h2>
        <div className="equipe-grid">
          {equipe.map((membro) => (
            <div key={membro.id} className="card-membro">
              <img src={membro.foto} alt={`Foto de ${membro.nome}`} className="foto-perfil" />
              <h3>{membro.nome}</h3>
              <p>{membro.cargo}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contato" className="footer">
        <p>&copy; 2026 Ecoclean. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}