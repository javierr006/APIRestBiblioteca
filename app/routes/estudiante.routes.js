module.exports = app => {
    const estudiantes = require("../controllers/estudiante.controller.js");
    var router = require("express").Router();

    // Crear un nuevo Estudiante
    router.post("/create/", estudiantes.create);
    // Obtener todos los Estudiantes
    router.get("/", estudiantes.findAll);
    // Obtener un Estudiante por ID
    router.get("/:id", estudiantes.findOne);
    // Actualizar un Estudiante por ID
    router.put("/update/:id", estudiantes.update);
    // Eliminar un Estudiante por ID
    router.delete("/delete/:id", estudiantes.delete);
    // Eliminar todos los Estudiantes
    router.delete("/delete/", estudiantes.deleteAll);

    // Endpoint base
    app.use("/api/estudiantes", router);
};
