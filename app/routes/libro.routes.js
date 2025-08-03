module.exports = app => {
    const libros = require("../controllers/libro.controller.js");
    var router = require("express").Router();

    // Crear un nuevo Libro
    router.post("/create/", libros.create);
    // Obtener todos los Libros
    router.get("/", libros.findAll);
    // Obtener libros activos (si implementaste findAllStatus)
    router.get("/status", libros.findAllStatus);
    // Obtener un Libro por ID
    router.get("/:id", libros.findOne);
    // Actualizar un Libro por ID
    router.put("/update/:id", libros.update);
    // Eliminar un Libro por ID
    router.delete("/delete/:id", libros.delete);
    // Eliminar todos los Libros
    router.delete("/delete/", libros.deleteAll);

    // Endpoint base
    app.use("/api/libros", router);
};
