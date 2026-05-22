import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role'); // Por si manejas 'admin' y 'cliente'

  // 1. Si no hay token, directo al Login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Opcional: Si la ruta requiere un rol específico y el usuario no lo tiene
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // Si es un cliente intentando entrar al panel de Admin, lo mandas a su propio dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // 3. Si todo está en orden, renderiza las rutas hijas mediante <Outlet />
  return <Outlet />;
};

export default ProtectedRoute;