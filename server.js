const express = require('express')
const fs = require('fs')

const app = express()
const PORT = 3000

const data = JSON.parse(fs.readFileSync('./cities.json', 'utf-8'))
const localidades = data.localidades

app.get('/', (req, res) => {
  res.json({
    descripcion: 'API de localidades de la Provincia de Buenos Aires',
    endpoints: [
      { metodo: 'GET', ruta: '/localidades', descripcion: 'Lista todas las localidades' },
      { metodo: 'GET', ruta: '/localidades/buscar?nombre=xxx', descripcion: 'Busca localidades por nombre' },
      { metodo: 'GET', ruta: '/localidades/:id', descripcion: 'Busca una localidad por id' },
    ]
  })
})

app.get('/localidades', (req, res) => {
  res.json({ status: 200, message: 'OK', data: localidades })
})

app.get('/localidades/buscar', (req, res) => {
  const { nombre } = req.query

  if (!nombre) {
    return res.status(400).json({ status: 400, message: 'Debe proporcionar el parámetro nombre' })
  }

  const resultados = localidades.filter(l =>
    l.nombre.toLowerCase().includes(nombre.toLowerCase())
  )

  if (resultados.length === 0) {
    return res.status(404).json({ status: 404, message: 'No se encontraron localidades' })
  }

  res.json({ status: 200, message: 'OK', data: resultados })
})

app.get("/localidades/:id", (req, res) => {
  const { id } = req.params;
  const localidad = localidades.find((l) => l.id === id);

  if (!localidad) {
    return res
      .status(404)
      .json({ status: 404, message: "Localidad no encontrada" });
  }

  res.json({ status: 200, message: "OK", data: localidad });
});

 app.use((req, res) => {
   res.status(404).json({ status: 404, message: "Ruta inexistente" });
 });

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
