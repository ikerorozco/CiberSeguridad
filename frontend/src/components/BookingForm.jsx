import { useState, useEffect } from 'react';
import './BookingForm.css';

const BookingForm = ({ onExito }) => {
  const [paso, setPaso] = useState(1); // Control de los 3 pasos (Stepper)
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    correo: '',
    fechaEvento: '',
    tipoEvento: '',
    paquete: 'Basico',
    espacio: 'Interior',
    cantidadHoras: 5,
    numeroPersonas: 50,
    direccion: ''
  });
  const [status, setStatus] = useState('');

  // === ESTADOS PARA EL MINI-REPRODUCTOR DE AUDIO (IDEA 1) ===
  const [trackActivo, setTrackActivo] = useState(null); // Guarda el nombre del track sonando
  const [audioRef, setAudioRef] = useState(null);       // Guarda la instancia del audio nativo

  const reproducirDemo = (trackUrl, nombreTrack) => {
    // Si el usuario hace clic en el mismo track que ya está sonando, lo pausamos
    if (trackActivo === nombreTrack) {
      audioRef.pause();
      setTrackActivo(null);
      return;
    }

    // Si ya había otro audio sonando, lo detenemos primero
    if (audioRef) {
      audioRef.pause();
    }

    // Creamos y reproducimos el nuevo track
    const nuevoAudio = new Audio(trackUrl);
    nuevoAudio.volume = 0.4; // Volumen moderado para no asustar al usuario
    nuevoAudio.play();
    
    setAudioRef(nuevoAudio);
    setTrackActivo(nombreTrack);

    // Cuando la canción termine, reseteamos el estado visual
    nuevoAudio.onended = () => {
      setTrackActivo(null);
    };
  };

  // Asegurar que si el componente se desmonta o cambia de paso, el audio se detenga automáticamente
  useEffect(() => {
    return () => {
      if (audioRef) audioRef.pause();
    };
  }, [audioRef, paso]);

  // Valores dinámicos para simular la cotización al momento
  const calcularCostosSimulados = () => {
    const precioBase = formData.paquete === 'Premium' ? 7500 : 5500;
    const extrasHoras = Math.max(0, formData.cantidadHoras - 5) * 1000; // $1,000 por hora extra
    const extrasPersonas = Math.max(0, formData.numeroPersonas - 50) * 20; // $20 por persona extra
    const subtotal = precioBase + extrasHoras + extrasPersonas;
    const anticipo = Math.round(subtotal * 0.3); // 30% de anticipo requerido
    return { subtotal, anticipo, restante: subtotal - anticipo };
  };

  const { subtotal, anticipo, restante } = calcularCostosSimulados();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const seleccionarPaquete = (tipo) => {
    setFormData({ ...formData, paquete: tipo });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (paso < 3) { setPaso(paso + 1); return; } // Avanza al siguiente paso si no es el final

    setStatus('Enviando y generando factura...');

    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('¡Solicitud enviada con éxito!');
        if (onExito) onExito(data.data);

        // Reset completo
        setFormData({
          nombre: '', telefono: '', correo: '', fechaEvento: '', 
          tipoEvento: '', paquete: 'Basico', espacio: 'Interior', 
          cantidadHoras: 5, numeroPersonas: 50, direccion: ''
        });
        setPaso(1);
      } else {
        setStatus(`Error: ${data.message}`);
      }
    } catch (error) {
      setStatus('Error de conexión con el servidor.');
    }
  };

  return (
    <div className="booking-stepper-container">
      
      {/* LÍNEA DE PROGRESO DE PASOS (STEPPER UI) */}
      <div className="stepper-indicator">
        <div className={`step-dot ${paso >= 1 ? 'active' : ''}`}><span>1</span><p>Contacto</p></div>
        <div className={`step-line ${paso >= 2 ? 'active' : ''}`}></div>
        <div className={`step-dot ${paso >= 2 ? 'active' : ''}`}><span>2</span><p>Tu Evento</p></div>
        <div className={`step-line ${paso >= 3 ? 'active' : ''}`}></div>
        <div className={`step-dot ${paso >= 3 ? 'active' : ''}`}><span>3</span><p>Paquete</p></div>
      </div>

      <form onSubmit={handleSubmit} className="form-container-clean">
        
        {/* PASO 1: DATOS DE CONTACTO */}
        {paso === 1 && (
          <div className="step-content animation-fade">
            <h4 className="step-title">Información de Contacto</h4>
            <input type="text" name="nombre" placeholder="Nombre completo" value={formData.nombre} onChange={handleChange} required className="form-input-premium" />
            <input type="tel" name="telefono" placeholder="Teléfono de contacto" value={formData.telefono} onChange={handleChange} required className="form-input-premium" />
            <input type="email" name="correo" placeholder="Correo electrónico" value={formData.correo} onChange={handleChange} required className="form-input-premium" />
            
            <button type="button" className="btn-next-step" onClick={() => formData.nombre && formData.telefono && formData.correo ? setPaso(2) : setStatus('Por favor llena los campos obligatorios')}>
              Continuar ➡️
            </button>
          </div>
        )}

        {/* PASO 2: DETALLES LOGÍSTICOS DEL EVENTO */}
        {paso === 2 && (
          <div className="step-content animation-fade">
            <h4 className="step-title">Configuración del Evento</h4>
            
            <div className="input-group-row">
              <div style={{ flex: 1 }}>
                <label className="form-label-premium">Fecha del evento:</label>
                <input type="date" name="fechaEvento" value={formData.fechaEvento} onChange={handleChange} required className="form-input-premium" />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label-premium">Lugar del espacio:</label>
                <select name="espacio" value={formData.espacio} onChange={handleChange} className="form-input-premium">
                  <option value="Interior">Interior (Salón/Casa)</option>
                  <option value="Exterior">Exterior (Jardín/Terraza)</option>
                </select>
              </div>
            </div>

            <input type="text" name="tipoEvento" placeholder="Tipo de evento (Ej. Boda, XV Años, Graduación)" value={formData.tipoEvento} onChange={handleChange} required className="form-input-premium" />
            <input type="text" name="direccion" placeholder="Dirección exacta del recinto" value={formData.direccion} onChange={handleChange} required className="form-input-premium" />

            <div className="input-group-row">
              <div style={{ flex: 1 }}>
                <label className="form-label-premium">Horas de Música (Min. 5):</label>
                <input type="number" name="cantidadHoras" min="1" value={formData.cantidadHoras} onChange={handleChange} required className="form-input-premium" />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label-premium">Aforo Invitados:</label>
                <input type="number" name="numeroPersonas" min="10" value={formData.numeroPersonas} onChange={handleChange} required className="form-input-premium" />
              </div>
            </div>

            <div className="navigation-buttons">
              <button type="button" className="btn-back-step" onClick={() => setPaso(1)}>⬅️ Atrás</button>
              <button type="button" className="btn-next-step" onClick={() => formData.fechaEvento && formData.tipoEvento && formData.direccion ? setPaso(3) : setStatus('Por favor completa los detalles del evento')}>Continuar ➡️</button>
            </div>
          </div>
        )}

        {/* PASO 3: SELECCIÓN VISUAL DE PAQUETES Y PRECIO FINAL */}
        {paso === 3 && (
          <div className="step-content animation-fade">
            <h4 className="step-title">Selecciona tu Experiencia Audiovisual</h4>
            
            {/* COMPONENTE SOUNDBOARD INTERACTIVO (IDEA 1) */}
            <div className="soundboard-container">
              <p className="soundboard-title">🔊 Escucha una muestra en vivo de nuestros sets:</p>
              <div className="soundboard-buttons">
                <button 
                  type="button" 
                  className={`btn-sound ${trackActivo === 'Basico' ? 'playing' : ''}`}
                  onClick={() => reproducirDemo('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 'Basico')}
                >
                  {trackActivo === 'Basico' ? '⏸️ Pausar Demo Club' : '▶️ Mix Básico (Club House)'}
                </button>

                <button 
                  type="button" 
                  className={`btn-sound ${trackActivo === 'Premium' ? 'playing' : ''}`}
                  onClick={() => reproducirDemo('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', 'Premium')}
                >
                  {trackActivo === 'Premium' ? '⏸️ Pausar Demo Premium' : '▶️ Mix Premium (Festival Laser)'}
                </button>
              </div>
              {trackActivo && (
                <div className="audio-wave-anim">
                  <span></span><span></span><span></span><span></span>
                </div>
              )}
            </div>

            {/* INTERFAZ DE TARJETAS DE PAQUETE INTERACTIVAS */}
            <div className="packages-premium-grid">
              <div className={`package-ui-card ${formData.paquete === 'Basico' ? 'selected' : ''}`} onClick={() => seleccionarPaquete('Basico')}>
                <div className="package-icon">💎</div>
                <h5>Paquete Básico</h5>
                <p className="package-price">$5,500 MXN</p>
                <ul>
                  <li>Audio Profesional base</li>
                  <li>Cabina clásica DJ</li>
                  <li>Iluminación rítmica</li>
                </ul>
              </div>

              <div className={`package-ui-card ${formData.paquete === 'Premium' ? 'selected' : ''}`} onClick={() => seleccionarPaquete('Premium')}>
                <div className="package-glow-badge">RECOMENDADO</div>
                <div className="package-icon">👑</div>
                <h5>Paquete Premium</h5>
                <p className="package-price">$7,500 MXN</p>
                <ul>
                  <li>Audio de alta potencia</li>
                  <li>Cabina Neón LED Pro</li>
                  <li>Robóticas e iluminación láser</li>
                </ul>
              </div>
            </div>

            {/* PANEL DE COSTOS DINÁMICO EN TIEMPO REAL */}
            <div className="live-calculator-panel">
              <p className="calc-title">📊 Previsualización del Costo Estimado</p>
              <div className="calc-row"><span>Monto Subtotal:</span> <strong>${subtotal.toLocaleString()} MXN</strong></div>
              <div className="calc-row"><span>Anticipo de Reserva (30%):</span> <strong className="text-pink-light">${anticipo.toLocaleString()} MXN</strong></div>
              <div className="calc-row total-highlight"><span>Restante en Evento:</span> <strong className="text-cyan">${restante.toLocaleString()} MXN</strong></div>
            </div>

            <div className="navigation-buttons">
              <button type="button" className="btn-back-step" onClick={() => setPaso(2)}>⬅️ Modificar Datos</button>
              <button type="submit" className="btn-submit-premium">🚀 Solicitar y Reservar</button>
            </div>
          </div>
        )}
        
        {status && <p className="text-gold text-center status-message-stepper">{status}</p>}
      </form>
    </div>
  );
};

export default BookingForm;