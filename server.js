const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let todos = [];
let idCounter = 1;

// Obtener todas las tareas
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Crear una nueva tarea
app.post('/todos', (req, res) => {
  const { nombre, descripcion, categoria } = req.body;
  if (!nombre || !categoria) {
    return res.status(400).json({ error: 'Nombre y categoría son obligatorios' });
  }
  const nuevaTarea = {
    id: idCounter++,
    nombre,
    descripcion: descripcion || '',
    categoria,
    realizada: false,
    fechaCreacion: new Date(),
    fechaRealizacion: null
  };
  todos.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

// Actualizar un estado de tarea (marcar como realizada o no)
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = todos.find(t => t.id === id);
  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  const { realizada } = req.body;
  if (typeof realizada !== 'boolean') {
    return res.status(400).json({ error: 'Debe especificar el estado realizada como booleano' });
  }

  tarea.realizada = realizada;
  tarea.fechaRealizacion = realizada ? new Date() : null;

  res.json(tarea);
});

// Eliminar una tarea
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  todos.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
