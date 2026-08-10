import React, { useState } from 'react';
import './App.css';
import logo from './assets/logo.jpg';
import marceloImg from './assets/marcelo.jpg';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      {/* CABEÇALHO / HEADER */}
      <header className="header">
        <div className="logo-container">
          <img src={logo} alt="Ecoclean Logo" className="logo-img" />
          <span className="brand-title">ECOCLEAN</span>
        </div>

        <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#visao" onClick={() => setMenuOpen(false)}>Visão & Missão</a>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#equipe" onClick={() => setMenuOpen(false)}>Equipe</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
        </nav>

        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </header>

      {/* HERO / INÍCIO */}
      <section id="inicio" className="hero-section">
        <div className="hero-content">
          <span className="badge">Sustentabilidade & Saneamento</span>
          <h1>Inovação na Gestão de Resíduos e Saneamento Ambiental</h1>
          <p>
            Transformamos resíduos em recursos e promovemos soluções completas para preservar o meio ambiente e construir cidades mais limpas e sustentáveis.
          </p>
          <div className="hero-buttons">
            <a href="#servicos" className="btn-primary">Nossos Serviços</a>
            <a href="#contato" className="btn-secondary">Fale Conosco</a>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="section container">
        <div className="grid-2">
          <div className="section-text">
            <h2>Sobre a Ecoclean</h2>
            <p className="lead">
              A Ecoclean é referência em soluções ambientalmente responsáveis, atuando no gerenciamento integrado de resíduos sólidos e saneamento.
            </p>
            <p>
              Desenvolvemos estratégias inteligentes de coleta, tratamento, triagem e destinação final de resíduos industriais e urbanos. Nosso compromisso é mitigar impactos ambientais promovendo a economia circular e a eficiência operacional.
            </p>
          </div>
          <div className="stats-card">
            <div className="stat-item">
              <h3>100%</h3>
              <p>Conformidade Ambiental</p>
            </div>
            <div className="stat-item">
              <h3>+50t</h3>
              <p>Resíduos Tratados</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Atendimento Operacional</p>
            </div>
          </div>
        </div>
      </section>

      {/* VISÃO & MISSÃO */}
      <section id="visao" className="section bg-light">
        <div className="container text-center">
          <h2>Missão, Visão e Valores</h2>
          <div className="cards-grid3">
            <div className="info-card">
              <div className="icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <h3>Missão</h3>
              <p>Oferecer serviços de saneamento e gestão de resíduos com máxima eficiência, promovendo a saúde pública e a sustentabilidade ambiental.</p>
            </div>

            <div className="info-card">
              <div className="icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
                  <path d="M12 12L2.5 7.5"></path>
                  <path d="M12 12v10"></path>
                </svg>
              </div>
              <h3>Visão</h3>
              <p>Ser referência na transição para a economia circular e na modernização dos sistemas de saneamento e gestão ambiental.</p>
            </div>

            <div className="info-card">
              <div className="icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3>Valores</h3>
              <p>Responsabilidade socioambiental, inovação técnica, ética, transparência e comprometimento com o futuro do planeta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="section container">
        <h2 className="text-center">Nossas Soluções</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
            </div>
            <h3>Gestão de Resíduos Sólidos</h3>
            <p>Planejamento completo, triagem, logística reversa, reciclagem e destinação final ambientalmente adequada de resíduos urbanos e industriais.</p>
          </div>

          <div className="service-card">
            <div className="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
              </svg>
            </div>
            <h3>Saneamento Ambiental</h3>
            <p>Tratamento de efluentes, monitoramento da qualidade do solo e da água, além de soluções técnicas para preservação de ecossistemas.</p>
          </div>

          <div className="service-card">
            <div className="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3>Consultoria & Licenciamento</h3>
            <p>Elaboração de Planos de Gerenciamento de Resíduos Sólidos (PGRS) e assessoria especializada em legislação e licenciamento ambiental.</p>
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section id="equipe" className="section bg-dark text-white">
        <div className="container text-center">
          <h2>Liderança & Equipe</h2>
          <p className="section-sub">Profissionais capacitados para transformar a gestão ambiental e de saneamento.</p>
          
          <div className="team-center">
            <div className="team-card">
              <div className="avatar-frame">
                <img src={marceloImg} alt="Marcelo De Sorte" className="team-photo" />
              </div>
              <h3>Marcelo De Sorte</h3>
              <span className="team-role">Fundador & Diretor Geral</span>
              <p>Especialista em Gestão Ambiental e Saneamento Básico, com foco em soluções eficientes para a preservação do ecossistema.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="section container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Entre em Contato</h2>
            <p>Fale com nossa equipe técnica para consultorias, orçamentos ou parcerias institucionais.</p>
            <ul className="info-list">
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Cabo Delgado, Moçambique</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>contato@ecoclean.co.mz</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>+258 800 000 000</span>
              </li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Seu Nome" required />
            <input type="email" placeholder="Seu E-mail" required />
            <input type="text" placeholder="Assunto" required />
            <textarea placeholder="Como podemos ajudar o seu projeto?" rows="5" required></textarea>
            <button type="submit" className="btn-primary">Enviar Mensagem</button>
          </form>
        </div>
      </section>

      {/* RODAPÉ COMPLETO */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-col">
            <div className="logo-container">
              <img src={logo} alt="Ecoclean Logo" className="logo-img" />
              <span className="brand-title text-white">ECOCLEAN</span>
            </div>
            <p className="footer-desc">Soluções integradas em saneamento e gestão de resíduos sólidos para um desenvolvimento sustentável.</p>
          </div>

          <div className="footer-col">
            <h4>Navegação</h4>
            <ul className="footer-links">
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre Nossos Serviços</a></li>
              <li><a href="#visao">Visão & Missão</a></li>
              <li><a href="#servicos">Soluções Ambientais</a></li>
              <li><a href="#equipe">Equipe</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Atuação</h4>
            <p>Gestão Integrada de Resíduos</p>
            <p>Tratamento de Efluentes & Água</p>
            <p>Licenciamento & Consultoria PGRS</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ecoclean - Gestão de Resíduos Sólidos e Saneamento. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;