Event Management & Quotation System (DJ & Production)

Este proyecto es una plataforma web completa de punta a punta (Full-Stack) diseñada para la gestión automatizada de cotizaciones de eventos, control de inventario de mobiliario a la medida (cabinas DJ, barras neón) y administración de contenidos. Cuenta con una arquitectura robusta orientada a la seguridad cibernética, aplicando mitigaciones contra vectores de ataque comunes en el desarrollo web actual.

Stack Tecnológico
FrontendReact.js (Vite como empaquetador)
React Router DOM (Gestión de enrutamiento dinámico)
CSS3 Vanilla (Diseño responsivo con estética interactiva Cyberpunk/Neón)

Backend & Base de DatosNode.js & Express (Arquitectura RESTful)
MongoDB & Mongoose (Modelado de datos NoSQL orientado a documentos)

Arquitectura de Seguridad (Cybersecurity Hardening)

El sistema ha sido diseñado siguiendo principios de seguridad profunda (Defense in Depth) tanto en el cliente como en el servidor para salvaguardar la integridad de los datos:

1. Client-Side Guards (Protección de Rutas)
ProtectedRoute Interceptor: Bloquea el renderizado de vistas protegidas (/admin, /dashboard) a nivel de árbol de componentes de React si no se detecta una sesión válida en el localStorage.
Doble Capa de Verificación Estricta: Si el estado de la sesión expira o el token es alterado en tiempo de ejecución, las peticiones internas de datos (fetchHistorial / fetchEventos) interrumpen la ejecución, limpian los residuos de la sesión y redirigen forzadamente al usuario hacia la pantalla de /login.

2. Server-Side Hardening (Mitigaciones en Backend)helmet: Inyección de cabeceras HTTP seguras para mitigar vulnerabilidades de XSS y Clickjacking.
express-rate-limit: Protección activa contra ataques de Fuerza Bruta en los endpoints críticos de autenticación y denegación de servicio (DoS).
express-mongo-sanitize: Sanitización estricta de las entradas del usuario para prevenir ataques de Inyección NoSQL (SQLi/NoSQLi) en los payload de las peticiones.
bcryptjs & jsonwebtoken: Cifrado hash robusto para el almacenamiento de contraseñas y uso de tokens JWT firmados para el control de sesiones asíncronas

Instalación y Despliegue Local

Requisitos PreviosNode.js (v18 o superior)
Instancia local o remota de MongoDB (Atlas)

1. Configuración del Backend
Navega a la carpeta del servidor:

cd backend

Instala las dependencias declaradas en el package.json:

npm install

Crea un archivo .env en la raíz de la carpeta backend y define tus credenciales:

PORT=5000
MONGO_URI=tu_cadena_de_conexion_mongodb
JWT_SECRET=tu_firma_secreta_global


Levanta el servidor en modo de desarrollo con recarga automática (nodemon):

npm run dev

2. Configuración del Frontend

Navega a la carpeta de la interfaz:

cd frontend

Instala los paquetes requeridos:

npm install
Configura el archivo de entorno .env (Vite requiere el prefijo VITE_ para exponer variables al cliente):

VITE_API_URL=http://localhost:5000/api


Inicializa el servidor local de desarrollo de Vite

npm run dev

Módulos Destacados
Aislamiento del DOM para Impresión en Caliente: El módulo de facturación del cliente clona e inyecta dinámicamente nodos en el cuerpo raíz del documento (document.body) fuera del flujo reactivo de la aplicación. Esto asegura una renderización limpia en formato PDF/Papel sin interferir con el ciclo de vida de los componentes ni imprimir elementos innecesarios de la interfaz de usuario (como botones o barras de navegación).

Módulo SaaS KPI Dashboard: Tablero de control administrativo con filtrado interactivo que calcula ingresos en tiempo real (.reduce()) discriminando de forma automatizada los estados financieros del negocio.