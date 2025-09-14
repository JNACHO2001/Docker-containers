import mysql from "mysql2"
import express from "express"

const app = express();
const PORT = 3000;

// Configurar conexión a MySQL
const connection = mysql.createConnection({
  host: "mysql", 
  port:3306,
  user: 'root',
  password: 'root',
});

// Conectar a MySQL
function connectWithRetry() {
  connection.connect(err => {
    if (err) {
      console.error('Error conectando a MySQL, reintentando en 5s...', err.message);
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log('Conectado a MySQL correctamente!');
    }
  });
}
connectWithRetry();

// Ruta de prueba
app.get('/', (req, res) => {
  connection.query('SHOW DATABASES;', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
