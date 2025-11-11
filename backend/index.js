const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Datos de ejemplo
const items = [
  { id: 1, title: 'Artículo 1', content: 'Contenido 1' },
  { id: 2, title: 'Otro artículo', content: 'Contenido 2' },
  { id: 3, title: 'Lectura rápida', content: 'Contenido 3' },
  { id: 4, title: 'Artículo sobre Angular', content: 'Angular y API' },
];

// GET /items?search=texto
app.get('/items', (req, res) => {
  const q = (req.query.search || '').toLowerCase().trim();
  const filtered = items.filter(it =>
    it.title.toLowerCase().includes(q) ||
    it.content.toLowerCase().includes(q)
  );
  res.json(filtered);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor backend en http://localhost:${PORT}`));
