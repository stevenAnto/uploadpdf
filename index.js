const express = require('express');
const multer = require('multer');

const app = express();
const PORT = 3000;

// Multer config
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Solo PDFs'), false);
  }
};

const upload = multer({ storage, fileFilter });

// 🔥 ÚNICO ENDPOINT
app.post('/upload', upload.single('pdf'), (req, res) => {
  const { titulo, descripcion } = req.body;

  if (!req.file) {
    return res.status(400).json({ error: 'PDF requerido' });
  }

  res.json({
    mensaje: 'PDF subido correctamente',
    titulo,
    descripcion,
    archivo: req.file.filename
  });
});

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});

