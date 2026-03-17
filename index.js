
const fs = require("fs");
const express = require("express");
const app = express();

// Guardar desde la URL
app.get("/guardar", (req, res) => {
  const texto = req.query.texto || "Hola efimero";
  fs.writeFileSync("archivo.txt", texto);
  res.send("Archivo guardado: " + texto);
});

// Leer archivo
app.get("/leer", (req, res) => {
  if (fs.existsSync("archivo.txt")) {
    const data = fs.readFileSync("archivo.txt", "utf8");
    res.send("Contenido: " + data);
  } else {
    res.send("No hay archivo");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor listo"));