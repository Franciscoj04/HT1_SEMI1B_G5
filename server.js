const express = require('express');
const app = express();
const PORT = 3000;

// Endpoint de verificación de estado (health check)
app.get('/check', (req, res) => {
  res.sendStatus(200);
});

// Endpoint de información del API
app.get('/info', (req, res) => {
  res.json({
    Instancia: "Maquina 1 - Api 1",
    Curso: "Seminario de Sistemas 1 A",
    Grupo: "Grupo 5" 
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API 1 (Node.js) escuchando en el puerto ${PORT}`);
});
