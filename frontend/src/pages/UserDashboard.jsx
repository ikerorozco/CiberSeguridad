import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import './UserDashboard.css';

const UserDashboard = () => {
  const [historial, setHistorial] = useState([]);
  const navigate = useNavigate();

  const fetchHistorial = async () => {
    const token = localStorage.getItem('token');
    
    // === COMENTADO TEMPORALMENTE PARA TRABAJAR EL DISEÑO VISUAL LIBRE ===
    if (!token) { navigate('/login'); return; }
    // ===================================================================

    // Datos ficticios de respaldo para diseñar cómodamente sin depender del Backend
    const mockHistorial = [
      {
        _id: 'mock-1',
        tipoEvento: 'Graduación FES Iztacala',
        createdAt: new Date(),
        fechaEvento: new Date(Date.now() + 86400000 * 30), // En 30 días
        estado: 'Pendiente',
        nombre: 'Tu Nombre de Prueba',
        paquete: '👑 Paquete Graduación Premium',
        factura: {
          subtotal: 13500,
          anticipoRequerido: 4000,
          restante: 9500
        }
      },
      {
        _id: 'mock-2',
        tipoEvento: 'Fiesta Neon Privada',
        createdAt: new Date(Date.now() - 86400000 * 5),
        fechaEvento: new Date(Date.now() - 86400000 * 2), // Hace 2 días
        estado: 'Saldado',
        nombre: 'Tu Nombre de Prueba',
        paquete: '💎 Paquete Básico Club',
        factura: {
          subtotal: 7500,
          anticipoRequerido: 2500,
          restante: 0
        }
      }
    ];

    try {
      if (!token) {
        setHistorial(mockHistorial);
        return;
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/events/my-events`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.ok) {
        const data = await res.json();
        setHistorial(data.length > 0 ? data : mockHistorial);
      } else {
        setHistorial(mockHistorial);
      }
    } catch (error) {
      console.error(error);
      setHistorial(mockHistorial);
    }
  };

  useEffect(() => {
    fetchHistorial();
  }, [navigate]);

  const handleCotizacionExitosa = () => {
    fetchHistorial();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  // ENFOQUE INFALIBLE: Aislamiento completo del HTML para la capa de impresión
  const imprimirFactura = (id) => {
    const elementoOriginal = document.getElementById(`recibo-${id}`);
    if (!elementoOriginal) return;

    // 1. Clonamos la tarjeta para no romper el estado ni los eventos de React
    const clonRecibo = elementoOriginal.cloneNode(true);

    // 2. Removemos el botón de imprimir del clon para que no salga en el PDF/Papel
    const botonClonado = clonRecibo.querySelector('.btn-modern-view');
    if (botonClonado) botonClonado.remove();

    // 3. Creamos un contenedor contenedor flotante único para la impresión
    const areaImpresion = document.createElement('div');
    areaImpresion.id = 'print-window-area';
    areaImpresion.appendChild(clonRecibo);

    // 4. Lo inyectamos directo al cuerpo del documento (fuera de la app de React)
    document.body.appendChild(areaImpresion);

    // 5. Ejecutamos la orden de impresión nativa
    window.print();

    // 6. Al cerrar o guardar el PDF, limpiamos el DOM destruyendo el clon generado
    document.body.removeChild(areaImpresion);
  };

  return (
    <div className="dashboard-wrapper">
      {/* HEADER DEL PANEL */}
      <div className="text-center mb-50 no-print">
        <h1 className="title-neon">Mi Panel de Cliente</h1>
        <p className="text-gold">Gestiona tus cotizaciones e imprime tus comprobantes de pago</p>
        <button onClick={handleLogout} className="btn-submit" style={{ width: 'auto', padding: '10px 30px', backgroundColor: '#222', border: '1px solid #ff007f', marginTop: '15px' }}>
          Cerrar Sesión
        </button>
      </div>
      
      {/* SECCIÓN DEL FORMULARIO DE RESERVA */}
      <div className="flex-container no-print" style={{ justifyContent: 'center', marginBottom: '40px' }}>
        <div className="flex-item card-dark" style={{ width: '100%', maxWidth: '700px', padding: '30px' }}>
          <h2 className="text-cyan" style={{ marginTop: 0, marginBottom: '20px', textAlign: 'center' }}>⚡ Generar Nueva Cotización</h2>
          <BookingForm onExito={handleCotizacionExitosa} />
        </div>
      </div>

      {/* SECCIÓN DEL HISTORIAL Y RECIBOS */}
      <div className="mt-50">
        <h2 className="text-cyan border-bottom-pink no-print">📋 Mi Historial de Cotizaciones</h2>
        
        {historial.length === 0 ? (
          <p className="text-center" style={{ color: '#aaa', padding: '20px' }}>No has cotizado ningún evento aún.</p>
        ) : (
          <div className="invoice-grid mt-15">
            {historial.map(evento => (
              <div 
                key={evento._id} 
                id={`recibo-${evento._id}`} 
                className="invoice-compact-card card-glass printable-invoice"
              >
                <div className="invoice-header">
                  <h3 className="text-cyan">🎉 {evento.tipoEvento}</h3>
                  <span className={`status-badge-modern status-${evento.estado}`}>{evento.estado}</span>
                </div>
                
                <p className="invoice-date">Solicitado el: {new Date(evento.createdAt).toLocaleDateString()}</p>
                
                <div className="invoice-divider-clean"></div>
                
                <h4 className="text-gold text-center sub-title-invoice">Recibo Oficial</h4>
                
                <div className="invoice-details-clean">
                  <p><strong>Titular:</strong> {evento.nombre}</p>
                  <p><strong>Paquete:</strong> {evento.paquete}</p>
                  <p><strong>Fecha Evento:</strong> {new Date(evento.fechaEvento).toLocaleDateString()}</p>
                </div>
                
                <div className="invoice-totals-clean">
                  <p><span>Total:</span> <span className="text-white">${evento.factura?.subtotal?.toLocaleString()} MXN</span></p>
                  <p><span>Anticipo Neto:</span> <span className="text-pink-light">${evento.factura?.anticipoRequerido?.toLocaleString()} MXN</span></p>
                  <p className="remaining-total"><span>Saldo Restante:</span> <span className="text-cyan">${evento.factura?.restante?.toLocaleString()} MXN</span></p>
                </div>
                
                <button onClick={() => imprimirFactura(evento._id)} className="btn-modern-view no-print mt-15">
                  🖨️ Imprimir Factura
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;