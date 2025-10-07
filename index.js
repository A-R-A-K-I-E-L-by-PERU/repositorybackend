require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const port = process.env.PORT || 3000;
const secretKey = process.env.JWT_SECRET || 'my-secret-key'; // Usa variable de entorno para la clave secreta

// Middleware para parsear JSON
app.use(express.json());

// Ruta pública
app.get('/', (req, res) => {
  res.send('¡Hola, mundo! Este es mi backend desplegado.');
});

// Ruta para generar un token (simulación de login)
app.post('/login', (req, res) => {
  // Simula autenticación (en un caso real, verificarías usuario/contraseña)
  const user = { id: 1, username: 'testuser' };
  const token = jwt.sign(user, secretKey, { expiresIn: '1h' });
  res.json({ token });
});

// Middleware para verificar JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Formato: Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Acceso denegado, token requerido' });
  }

  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// Ruta protegida
app.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: 'Acceso a ruta protegida', user: req.user });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});