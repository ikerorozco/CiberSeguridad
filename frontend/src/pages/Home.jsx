import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  // Inicializamos el estado leyendo si ya había un tema guardado en el navegador (por defecto 'Cyberpunk')
  const [tema, setTema] = useState(localStorage.getItem('theme') || 'Cyberpunk');

  // Cada vez que el componente se monta, aseguramos que el HTML tenga el tema correcto
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);
  }, [tema]);

  const cambiarAtmosferaGlobal = (nuevoTema) => {
    setTema(nuevoTema);
    localStorage.setItem('theme', nuevoTema); // Guarda la elección de forma persistente
    document.documentElement.setAttribute('data-theme', nuevoTema); // Inyecta el atributo global
  };

  return (
    <div>
      {/* SECCIÓN PRINCIPAL CON VIDEO DE FONDO (HERO) */}
      <div className="hero-container">
        {/* El video cargado desde la carpeta public */}
        <video 
          src="/background-dj.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="hero-video"
        />

        {/* El contenido que flota encima del video */}
        <div className="hero-content">
          <h1 className="title-neon">DJ Gustavo Delgadillo</h1>
          <p className="text-gold text-lg"> 
            ¡La mejor producción para tu evento! Reggaetón, Banda, Electrónica y más.
          </p>

          {/* === PANEL SELECTOR DE ATMÓSFERA GLOBAL (IDEA 2) === */}
          <div className="global-theme-picker">
            <p className="picker-subtitle">🎛️ Sintoniza la atmósfera de tu fiesta:</p>
            <div className="theme-buttons-row">
              <button 
                type="button"
                className={`btn-theme-selector theme-cyber ${tema === 'Cyberpunk' ? 'active' : ''}`}
                onClick={() => cambiarAtmosferaGlobal('Cyberpunk')}
              >
                <span className="picker-dot"></span> Láser Cyberpunk
              </button>
              <button 
                type="button"
                className={`btn-theme-selector theme-retro ${tema === 'Retro' ? 'active' : ''}`}
                onClick={() => cambiarAtmosferaGlobal('Retro')}
              >
                <span className="picker-dot"></span> Retro Neón
              </button>
              <button 
                type="button"
                className={`btn-theme-selector theme-calida ${tema === 'Calida' ? 'active' : ''}`}
                onClick={() => cambiarAtmosferaGlobal('Calida')}
              >
                <span className="picker-dot"></span> Elegante Cálida
              </button>
            </div>
          </div>

          <a href="https://wa.me/525555555555" target="_blank" rel="noreferrer" className="btn-whatsapp">
            🔥 Cotiza rápido por WhatsApp
          </a>
        </div>
      </div>

      {/* CONTENIDO DE LA PÁGINA */}
      <main className="flex-container" style={{ padding: '40px 20px' }}>
        <section className="flex-item card-glass">
          <h2 className="text-cyan border-bottom-pink">Paquetes CDMX</h2>
          <ul className="package-list">
            <li>
              <strong className="text-gold">💎 Paquete Básico: $5,500</strong> <br/> 
              Servicio DJ x 5 hrs. <br/>
              Incluye: Bocina, Cabina y Luces.<br/>
              <span className="text-pink-light">*Hora extra: $1,200</span>
            </li>
            <li>
              <strong className="text-gold">👑 Paquete Premium: $7,500</strong> <br/>
              Servicio DJ x 5 hrs.<br/>
              Incluye: Pirotecnia, Máquinas CO2, 4 bocinas, Humo, Chisperos, Lasers y Cabezas Robóticas.<br/>
              <span className="text-pink-light">*Hora extra: $1,200</span>
            </li>
          </ul>
        </section>

        <section className="flex-item card-dark text-center">
          <h2 className="text-cyan">¿Listo para la fiesta?</h2>
          <p>Crea una cuenta o inicia sesión para cotizar tu evento y generar tu factura al instante.</p>
          <Link to="/login" className="btn-submit block-link">Ir a Cotizar</Link>
        </section>
      </main>

      {/* Nueva Sección de Redes Sociales */}
      <footer className="text-center mt-50 pt-20 border-bottom-pink" style={{ borderTop: '2px solid #ff007f', borderBottom: 'none', paddingBottom: '30px' }}>
        <h3 className="text-cyan">Síguenos en nuestras redes</h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', margin: '20px 0' }}>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gold text-lg block-link">📘 Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gold text-lg block-link">📸 Instagram</a>
          <a href="https://wa.me/525555555555" target="_blank" rel="noreferrer" className="text-gold text-lg block-link">💬 WhatsApp</a>
        </div>
        <p style={{ color: '#666', fontSize: '0.9rem' }}>© 2026 Gustavo Delgadillo Producciones. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Home;