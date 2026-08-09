import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const listaEstudiantes = [
  { id: 1, nombre: 'Alejandro García', correo: 'alejandro.garcia@email.com', nota: 8.5 },
  { id: 2, nombre: 'Beatriz López', correo: 'b.lopez99@email.com', nota: 9.2 },
  { id: 3, nombre: 'Carlos Mendoza', correo: 'mendoza.carlos@email.com', nota: 7.8 },
  { id: 4, nombre: 'Diana Martínez', correo: 'diana.mtz@email.com', nota: 9.5 },
  { id: 5, nombre: 'Eduardo Torres', correo: 'e.torres.edu@email.com', nota: 6.4 },
  { id: 6, nombre: 'Fernanda Ruiz', correo: 'fer.ruiz.v@email.com', nota: 8.8 },
  { id: 7, nombre: 'Gabriel Soto', correo: 'g.soto_prof@email.com', nota: 7.3 },
  { id: 8, nombre: 'Helena Castro', correo: 'helena.castro@email.com', nota: 4.1 },
  { id: 9, nombre: 'Iván Delgado', correo: 'delgado.ivan@email.com', nota: 8.2 },
  { id: 10, nombre: 'Julia Ortega', correo: 'j.ortega.msn@email.com', nota: 9.7 },
  { id: 11, nombre: 'Kevin Blanca', correo: 'k.blanca88@email.com', nota: 5.0 },
  { id: 12, nombre: 'Laura Méndez', correo: 'laura.mendez@email.com', nota: 8.9 },
  { id: 13, nombre: 'Mario Silva', correo: 'silva.mario@email.com', nota: 7.5 },
  { id: 14, nombre: 'Natalia Ríos', correo: 'n.rios.academia@email.com', nota: 9.3 },
  { id: 15, nombre: 'Oscar Peña', correo: 'oscar.pena@email.com', nota: 3.5 },
  { id: 16, nombre: 'Patricia Luna', correo: 'p.luna.vance@email.com', nota: 8.6 },
  { id: 17, nombre: 'Quique Jara', correo: 'quique.jara@email.com', nota: 7.0 },
  { id: 18, nombre: 'Rosa Valdés', correo: 'r.valdes.g@email.com', nota: 9.4 },
  { id: 19, nombre: 'Sergio Pardo', correo: 'sergio.pardo@email.com', nota: 6.8 },
  { id: 20, nombre: 'Teresa Vega', correo: 't.vega.solis@email.com', nota: 9.0 }
];

app.get('/estudiantes', (req, res) => {
  res.status(200).json({
    exito: true,
    total: listaEstudiantes.length,
    datos: listaEstudiantes
  });
});

app.get('/estudiantes/:id', (req, res) => {
  const idBuscado = parseInt(req.params.id, 10);
  const estudianteEncontrado = listaEstudiantes.find(e => e.id === idBuscado);

  if (!estudianteEncontrado) {
    return res.status(404).json({
      exito: false,
      error: `No se encontró ningún estudiante con el ID ${idBuscado}`
    });
  }

  res.status(200).json({
    exito: true,
    datos: estudianteEncontrado
  });
});

app.post('/estudiantes', (req, res) => {
  const { nombre, correo, nota } = req.body;

  if (!nombre || !correo || nota === undefined) {
    return res.status(400).json({
      exito: false,
      error: 'Por favor proporciona los campos requeridos: nombre, correo y nota'
    });
  }

  const nuevoId = listaEstudiantes.length > 0 
    ? Math.max(...listaEstudiantes.map(e => e.id)) + 1 
    : 1;

  const estudianteCreado = {
    id: nuevoId,
    nombre: nombre.trim(),
    correo: correo.trim().toLowerCase(),
    nota: Number(nota)
  };

  listaEstudiantes.push(estudianteCreado);

  res.status(201).json({
    exito: true,
    mensaje: 'Estudiante registrado correctamente',
    datos: estudianteCreado
  });
});

app.put('/estudiantes/:id', (req, res) => {
  const idObjetivo = parseInt(req.params.id, 10);
  const posicion = listaEstudiantes.findIndex(e => e.id === idObjetivo);

  if (posicion === -1) {
    return res.status(404).json({
      exito: false,
      error: `El estudiante con ID ${idObjetivo} no existe`
    });
  }

  const { nombre, correo, nota } = req.body;

  listaEstudiantes[posicion] = {
    ...listaEstudiantes[posicion],
    ...(nombre && { nombre: nombre.trim() }),
    ...(correo && { correo: correo.trim().toLowerCase() }),
    ...(nota !== undefined && { nota: Number(nota) })
  };

  res.status(200).json({
    exito: true,
    mensaje: 'Datos del estudiante actualizados',
    datos: listaEstudiantes[posicion]
  });
});

app.delete('/estudiantes/:id', (req, res) => {
  const idObjetivo = parseInt(req.params.id, 10);
  const posicion = listaEstudiantes.findIndex(e => e.id === idObjetivo);

  if (posicion === -1) {
    return res.status(404).json({
      exito: false,
      error: `El estudiante con ID ${idObjetivo} no existe`
    });
  }

  const [eliminado] = listaEstudiantes.splice(posicion, 1);

  res.status(200).json({
    exito: true,
    mensaje: 'Estudiante eliminado de la lista',
    datos: eliminado
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en la URL http://localhost:${PORT}`);
});