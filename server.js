// Importamos los módulos necesarios
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// Parse requests of content-type - application/json
app.use(bodyParser.json());

// Parse requests of content-type - application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// Importamos el objeto db con la conexión y modelos
const db = require("./app/models");
db.sequelize.sync();

// Ruta simple de prueba
app.get("/", (req, res) => {
  res.json({ message: "Ejercio en clase 1" });
});

// Importamos las rutas
require("./app/routes/libro.routes.js")(app);
require("./app/routes/estudiante.routes.js")(app);
require("./app/routes/prestamo.routes.js")(app);

// Configuramos el puerto y levantamos el servidor
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
