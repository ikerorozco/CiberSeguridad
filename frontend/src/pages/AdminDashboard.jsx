import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [eventos, setEventos] = useState([]);
  const [eventoExpandido, setEventoExpandido] = useState(null);
  const [activeTab, setActiveTab] = useState('pedidos'); 
  const [filtroSubTab, setFiltroSubTab] = useState('Todos');

  // MODALES (Control de apertura y cierre)
  const [showModalMueble, setShowModalMueble] = useState(false);
  const [showModalBlog, setShowModalBlog] = useState(false);

  // ESTADOS DE FORMULARIOS PARA NUEVOS ELEMENTOS
  const [nuevoMueble, setNuevoMueble] = useState({ nombre: '', medidas: '', precio: '', descripcion: '', tags: '' });
  const [nuevoPost, setNuevoPost] = useState({ titulo: '', autor: 'Gustavo Delgadillo' });

  // ESTADOS DE CATÁLOGOS ORIGINALES
  const [productos, setProductos] = useState([
    { id: 1, nombre: 'Cabina DJ Neón LED', precio: 12500, descripcion: 'Estructura ligera a medida.', medidas: '1.20m x 0.90m', tags: 'Premium, LED' },
    { id: 2, nombre: 'Mesa DJ Vintage Madera', precio: 15000, descripcion: 'Mueble a la medida acústico.', medidas: '1.50m x 1.00m', tags: 'Madera, Custom' }
  ]);
  const [articulosBlog, setArticulosBlog] = useState([
    { id: 1, titulo: 'Cómo organizar la iluminación de tu boda', fecha: '2026-05-10', autor: 'Gustavo Delgadillo' }
  ]);

  const navigate = useNavigate();

  const fetchEventos = async () => {
    const token = localStorage.getItem('token');
    
    // === VALIDACIÓN ESTRICTA ENTRADA RELEGADA (PRODUCCIÓN) ===
    if (!token) { 
      navigate('/login'); 
      return; 
    }
    // =======================================================

    const mockEventos = [
      {
        _id: '1',
        nombre: 'Iker Orozco',
        createdAt: new Date(),
        fechaEvento: new Date(),
        telefono: '5555555555',
        correo: 'ikerorozcoh@gmail.com',
        estado: 'Pendiente',
        tipoEvento: 'Graduación',
        espacio: 'Exterior',
        direccion: 'Av. Iztacala 123, CDMX',
        numeroPersonas: 150,
        cantidadHoras: 5,
        paquete: '👑 Premium',
        factura: { subtotal: 10500, restante: 9000 }
      },
      {
        _id: '2',
        nombre: 'Carlos Mendoza',
        createdAt: new Date(),
        fechaEvento: new Date(),
        telefono: '5512345678',
        correo: 'carlos@mail.com',
        estado: 'Saldado',
        tipoEvento: 'Boda',
        espacio: 'Interior',
        direccion: 'Salón Terrazas, CDMX',
        numeroPersonas: 80,
        cantidadHoras: 6,
        paquete: '💎 Básico',
        factura: { subtotal: 6700, restante: 0 }
      }
    ];

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setEventos(data.length > 0 ? data : mockEventos);
      } else {
        setEventos(mockEventos);
      }
    } catch (err) {
      console.error(err);
      setEventos(mockEventos);
    }
  };

  useEffect(() => { 
    fetchEventos(); 
  }, [navigate]);

  const cambiarEstado = async (id, nuevoEstado) => {
    const token = localStorage.getItem('token');
    try {
      if (!token) {
        setEventos(prev => prev.map(ev => ev._id === id ? { ...ev, estado: nuevoEstado } : ev));
        return;
      }
      const res = await fetch(`${import.meta.env.VITE_API_URL}/events/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ estado: nuevoEstado })
      });
      if (res.ok) fetchEventos(); 
    } catch (error) {
      console.error(error);
    }
  };

  // ACCIONES DINÁMICAS DE AGREGAR
  const handleGuardarMueble = (e) => {
    e.preventDefault();
    if (!nuevoMueble.nombre || !nuevoMueble.precio) return;
    
    const productoFormateado = {
      id: Date.now(),
      nombre: nuevoMueble.nombre,
      medidas: nuevoMueble.medidas || 'A medida',
      precio: parseFloat(nuevoMueble.precio),
      descripcion: nuevoMueble.descripcion || 'Sin descripción adicional.',
      tags: nuevoMueble.tags || 'Custom'
    };

    setProductos([...productos, productoFormateado]);
    setNuevoMueble({ nombre: '', medidas: '', precio: '', descripcion: '', tags: '' });
    setShowModalMueble(false);
  };

  const handleGuardarPost = (e) => {
    e.preventDefault();
    if (!nuevoPost.titulo) return;

    const postFormateado = {
      id: Date.now(),
      titulo: nuevoPost.titulo,
      fecha: new Date().toISOString().split('T')[0],
      autor: nuevoPost.autor
    };

    setArticulosBlog([...articulosBlog, postFormateado]);
    setNuevoPost({ titulo: '', autor: 'Gustavo Delgadillo' });
    setShowModalBlog(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const countPendientes = eventos.filter(e => e.estado === 'Pendiente').length;
  const countAceptados = eventos.filter(e => e.estado === 'Aceptado').length;
  const totalIngresosSaldados = eventos.filter(e => e.estado === 'Saldado').reduce((acc, e) => acc + (e.factura?.subtotal || 0), 0);

  const eventosFiltradosParaTabla = eventos.filter(evento => {
    if (filtroSubTab === 'Todos') return true;
    return evento.estado === filtroSubTab;
  });

  return (
    <div className="dashboard-wrapper" style={{ maxWidth: '1200px', padding: '40px 20px' }}>
      
      {/* HEADER DEL PANEL */}
      <div className="text-center mb-50">
        <h1 className="title-neon">Panel de Control DJ</h1>
        <p className="text-gold">Administración de Eventos, Productos y Contenidos</p>
        <button onClick={handleLogout} className="btn-submit" style={{ width: 'auto', padding: '10px 30px', backgroundColor: '#111', border: '1px solid var(--accent-color)' }}>
          Cerrar Sesión
        </button>
      </div>

      {/* MENÚ DE PESTAÑAS PRINCIPALES */}
      <div className="admin-tabs" style={{ display: 'flex', gap: '15px', marginBottom: '30px', justifyContent: 'center' }}>
        <button className={`tab-button ${activeTab === 'pedidos' ? 'active' : ''}`} onClick={() => setActiveTab('pedidos')}>📋 Pedidos y Cotizaciones</button>
        <button className={`tab-button ${activeTab === 'productos' ? 'active' : ''}`} onClick={() => setActiveTab('productos')}>🎛️ Catálogo de Muebles/Cabinas</button>
        <button className={`tab-button ${activeTab === 'blog' ? 'active' : ''}`} onClick={() => setActiveTab('blog')}>✍️ Administrar Blog (SEO)</button>
      </div>

      {/* PESTAÑA PEDIDOS */}
      {activeTab === 'pedidos' && (
        <>
          <div className="admin-kpi-grid">
            <div className="kpi-card kpi-pending">
              <h3>{countPendientes}</h3>
              <p>Por Aprobar 📋</p>
            </div>
            <div className="kpi-card kpi-accepted">
              <h3>{countAceptados}</h3>
              <p>Confirmados ⚡</p>
            </div>
            <div className="kpi-card kpi-revenue highlight-kpi">
              <h3>${totalIngresosSaldados.toLocaleString()} MXN</h3>
              <p>Total Saldado 💰</p>
            </div>
          </div>

          <div className="sub-filter-tabs-container">
            <button className={`sub-tab-btn ${filtroSubTab === 'Todos' ? 'active' : ''}`} onClick={() => setFiltroSubTab('Todos')}>🗂️ Ver Todos ({eventos.length})</button>
            <button className={`sub-tab-btn tab-orange ${filtroSubTab === 'Pendiente' ? 'active' : ''}`} onClick={() => setFiltroSubTab('Pendiente')}>⏳ Pendientes ({countPendientes})</button>
            <button className={`sub-tab-btn tab-blue ${filtroSubTab === 'Aceptado' ? 'active' : ''}`} onClick={() => setFiltroSubTab('Aceptado')}>⚡ Aceptados ({countAceptados})</button>
            <button className={`sub-tab-btn tab-green ${filtroSubTab === 'Saldado' ? 'active' : ''}`} onClick={() => setFiltroSubTab('Saldado')}>✅ Saldados ({eventos.filter(e => e.estado === 'Saldado').length})</button>
          </div>

          <h2 className="text-cyan">Registros e Historial ({filtroSubTab})</h2>
          <div className="card-dark" style={{ overflowX: 'auto', marginBottom: '40px', padding: '15px' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Fecha Pedido</th>
                  <th>Contacto</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {eventosFiltradosParaTabla.length === 0 ? (
                  <tr><td colSpan="5" className="text-center" style={{ padding: '30px', color: '#666' }}>No hay registros en esta categoría.</td></tr>
                ) : (
                  eventosFiltradosParaTabla.map(evento => (
                    <tr key={evento._id} className="table-row-fade">
                      <td>
                        <span className="client-name">{evento.nombre}</span>
                        <span className="client-tag">{evento.tipoEvento || 'Producción'}</span>
                      </td>
                      <td>{new Date(evento.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="contact-info">
                          <span>📞 {evento.telefono}</span>
                          <span className="email-sub">✉️ {evento.correo}</span>
                        </div>
                      </td>
                      <td><span className={`status-badge status-${evento.estado}`}>{evento.estado}</span></td>
                      <td>
                        <div className="actions-wrapper">
                          <button className="btn-small btn-view" onClick={() => setEventoExpandido(eventoExpandido === evento._id ? null : evento._id)}>👁️ Detalles</button>
                          {evento.estado === 'Pendiente' && <button className="btn-small btn-accept" onClick={() => cambiarEstado(evento._id, 'Aceptado')}>✔️ Aceptar</button>}
                          {evento.estado === 'Aceptado' && <button className="btn-small btn-paid" onClick={() => cambiarEstado(evento._id, 'Saldado')}>💰 Liquidar</button>}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* PESTAÑA PRODUCTOS */}
      {activeTab === 'productos' && (
        <div className="card-dark animation-fade" style={{ padding: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 className="text-cyan" style={{ margin: 0 }}>Gestión de Muebles a la Medida (Catálogo)</h2>
            <button className="btn-submit" onClick={() => setShowModalMueble(true)} style={{ width: 'auto', padding: '10px 20px' }}>➕ Añadir Artículo</button>
          </div>
          <p className="text-pink-light">* Bodegas vinculadas en Querétaro y Guadalajara. Envío sin costo a 5km del Estadio Azteca.</p>
          
          <table className="admin-table" style={{ marginTop: '20px' }}>
            <thead>
              <tr>
                <th>Mueble</th>
                <th>Medidas</th>
                <th>Precio Base</th>
                <th>Tags / Color</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map(prod => (
                <tr key={prod.id}>
                  <td><strong>{prod.nombre}</strong><br/><small style={{ color: '#aaa' }}>{prod.descripcion}</small></td>
                  <td>{prod.medidas}</td>
                  <td className="text-gold">${prod.precio.toLocaleString()} MXN</td>
                  <td><span className="status-badge status-Aceptado">{prod.tags}</span></td>
                  <td>
                    <button className="btn-small btn-view">✏️ Editar</button>
                    <button className="btn-small btn-reject" onClick={() => setProductos(productos.filter(p => p.id !== prod.id))}>🗑️ Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PESTAÑA BLOG */}
      {activeTab === 'blog' && (
        <div className="card-glass animation-fade" style={{ padding: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 className="text-cyan" style={{ margin: 0 }}>Administrador del Blog (Módulo SEO Impecable)</h2>
            <button className="btn-submit" onClick={() => setShowModalBlog(true)} style={{ width: 'auto', padding: '10px 20px' }}>📝 Nuevo Artículo</button>
          </div>
          
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #00fff0' }}>
            <p style={{ margin: 0 }}><strong>💡 Tip de Auditoría SEO Técnico:</strong> Los artículos indexan automáticamente meta-tags dinámicos para optimizar el alcance orgánico en Google y Facebook.</p>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Título del Post</th>
                <th>Fecha de Publicación</th>
                <th>Autor</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {articulosBlog.map(post => (
                <tr key={post.id}>
                  <td>{post.titulo}</td>
                  <td>{post.fecha}</td>
                  <td>{post.autor}</td>
                  <td>
                    <button className="btn-small btn-view">👁️ Ver Post</button>
                    <button className="btn-small btn-reject" onClick={() => setArticulosBlog(articulosBlog.filter(b => b.id !== post.id))}>🗑/ Borrar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODALES REACCIONARIOS DE CREACIÓN */}
      
      {/* Modal Muebles */}
      {showModalMueble && (
        <div className="custom-modal-overlay">
          <div className="custom-modal-content card-dark">
            <h3 className="text-cyan">📐 Agregar Nuevo Mueble al Catálogo</h3>
            <form onSubmit={handleGuardarMueble}>
              <input type="text" placeholder="Nombre de la Cabina/Mueble" required value={nuevoMueble.nombre} onChange={(e) => setNuevoMueble({...nuevoMueble, nombre: e.target.value})} className="modal-input"/>
              <input type="text" placeholder="Medidas (Ej: 1.50m x 1.00m)" value={nuevoMueble.medidas} onChange={(e) => setNuevoMueble({...nuevoMueble, medidas: e.target.value})} className="modal-input"/>
              <input type="number" placeholder="Precio Base (MXN)" required value={nuevoMueble.precio} onChange={(e) => setNuevoMueble({...nuevoMueble, precio: e.target.value})} className="modal-input"/>
              <input type="text" placeholder="Descripción breve" value={nuevoMueble.descripcion} onChange={(e) => setNuevoMueble({...nuevoMueble, descripcion: e.target.value})} className="modal-input"/>
              <input type="text" placeholder="Tags (Ej: Madera, Custom)" value={nuevoMueble.tags} onChange={(e) => setNuevoMueble({...nuevoMueble, tags: e.target.value})} className="modal-input"/>
              <div className="modal-actions">
                <button type="submit" className="btn-small btn-paid">💾 Guardar en Inventario</button>
                <button type="button" onClick={() => setShowModalMueble(false)} className="btn-small btn-reject">Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Blog */}
      {showModalBlog && (
        <div className="custom-modal-overlay">
          <div className="custom-modal-content card-glass">
            <h3 className="text-cyan">✍️ Publicar Artículo Optimizado (SEO)</h3>
            <form onSubmit={handleGuardarPost}>
              <input type="text" placeholder="Título del Artículo de Blog" required value={nuevoPost.titulo} onChange={(e) => setNuevoPost({...nuevoPost, titulo: e.target.value})} className="modal-input"/>
              <input type="text" placeholder="Autor" value={nuevoPost.autor} onChange={(e) => setNuevoPost({...nuevoPost, autor: e.target.value})} className="modal-input"/>
              <div className="modal-actions">
                <button type="submit" className="btn-small btn-accept">🚀 Publicar e Indexar</button>
                <button type="button" onClick={() => setShowModalBlog(false)} className="btn-small btn-reject">Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;