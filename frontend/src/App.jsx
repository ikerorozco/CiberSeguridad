import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

// =========================================================
// GUARDIÁN DE SEGURIDAD (PROTECTED ROUTE)
// =========================================================
const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  // 1. Si no hay token guardado, rebota al login de inmediato
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Si la ruta es exclusiva de Admin y el rol no coincide, lo manda al panel de cliente
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  // 3. Si todo es correcto, permite el paso a la vista correspondiente
  return <Outlet />;
};

// =========================================================
// COMPONENTE DE NAVEGACIÓN INTELIGENTE
// =========================================================
const Navigation = () => {
  const location = useLocation();
  
  // Lista de rutas donde NO queremos que se vea el botón de Login
  const rutasOcultas = ['/login', '/dashboard', '/admin'];
  const mostrarLogin = !rutasOcultas.includes(location.pathname);

  return (
    <nav className="main-nav">
      <Link to="/" className="nav-link-home">🏠 Inicio</Link>
      {mostrarLogin && (
        <Link to="/login" className="nav-link-login">🔑 Mi Cuenta (Login/Registro)</Link>
      )}
    </nav>
  );
};

// =========================================================
// ENRUTADOR PRINCIPAL DE LA APLICACIÓN
// =========================================================
function App() {
  return (
    <Router>
      <Navigation />
      
      <Routes>
        {/* === RUTAS PÚBLICAS === */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* === RUTAS PROTEGIDAS GENERALES (Cualquier usuario logueado) === */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<UserDashboard />} />
        </Route>

        {/* === RUTAS PROTEGIDAS EXCLUSIVAS (Solo administradores) === */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* === REDIRECCIÓN POR DEFECTO === */}
        {/* Si intentan escribir cualquier otra cosa o ruta rota, al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;