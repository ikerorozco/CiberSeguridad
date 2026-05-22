import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ nombre: '', correo: '', password: '' });
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        if (isLogin) {
          localStorage.setItem('token', data.token); 
          localStorage.setItem('role', data.user.role);
          data.user.role === 'admin' ? navigate('/admin') : navigate('/dashboard');
        } else {
          setMensaje('Registro exitoso. Ahora inicia sesión.');
          setIsLogin(true);
        }
      } else {
        setMensaje(data.message);
      }
    } catch (error) {
      setMensaje('Error de conexión');
    }
  };

  return (
    <div className="split-login-container">
      
      {/* MITAD IZQUIERDA: IMPACTO VISUAL CON VIDEO */}
      <div className="login-visual-side">
        <video 
          src="/login-side.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="login-side-video"
        />
        <div className="login-visual-overlay"></div>
        <div className="login-visual-content">
          <h2 className="title-neon">GDL Producciones</h2>
          <p className="text-gold">El ritmo, la iluminación y la máxima seguridad para tu evento en un solo lugar.</p>
        </div>
      </div>

      {/* MITAD DERECHA: FORMULARIO PREMIUM E INTERACTIVO */}
      <div className="login-form-side">
        <div className="modern-login-card">
          <h2 className="text-cyan text-center title-glow">
            {isLogin ? 'Iniciar Sesión' : 'Registro de Cliente'}
          </h2>
          
          <form onSubmit={handleSubmit} className="form-container modern-inputs">
            {!isLogin && (
              <div className="input-group">
                <input type="text" name="nombre" placeholder="Nombre completo" onChange={handleChange} required />
              </div>
            )}
            
            <div className="input-group">
              <input type="email" name="correo" placeholder="Correo electrónico" onChange={handleChange} required />
            </div>
            
            <div className="input-group">
              <input type="password" name="password" placeholder="Contraseña segura" onChange={handleChange} required />
            </div>
            
            <button type="submit" className="btn-modern-submit">
              {isLogin ? 'Entrar al Panel' : 'Registrarme'}
            </button>
          </form>
          
          <p className="link-toggle" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? '¿No tienes cuenta? Regístrate aquí' : 'Ya tengo cuenta, iniciar sesión'}
          </p>
          
          {mensaje && <p className="text-gold text-center error-message-glow">{mensaje}</p>}
        </div>
      </div>

    </div>
  );
};

export default Login;