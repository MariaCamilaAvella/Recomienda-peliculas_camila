
const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
    methods: ["GET", "POST"],
  })
);
app.use(express.json());

app.post("/api/recomienda", async (req, res) => {
  const { nombre, pelicula } = req.body;

  if (
    typeof nombre !== "string" ||
    typeof pelicula !== "string" ||
    !nombre.trim() ||
    !pelicula.trim() ||
    nombre.length > 100 ||
    pelicula.length > 200
  ) {
    return res.status(400).json({ mensaje: "Datos inválidos" });
  }

  try {
    await db.query(
      "INSERT INTO recomendaciones (nombre, pelicula) VALUES ($1, $2)",
      [nombre.trim(), pelicula.trim()]
    );
    res.status(201).json({
      mensaje: `Gracias ${nombre.trim()}, recomendaste "${pelicula.trim()}"`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al guardar en la base de datos" });
  }
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));