module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();

    // Crear un nuevo Préstamo
    router.post("/create/", prestamos.create);
    // Obtener todos los Préstamos
    router.get("/", prestamos.findAll);
    // Obtener un Préstamo por ID
    router.get("/:id", prestamos.findOne);
    // Actualizar un Préstamo por ID
    router.put("/update/:id", prestamos.update);
    // Eliminar un Préstamo por ID
    router.delete("/delete/:id", prestamos.delete);
    // Eliminar todos los Préstamos
    router.delete("/delete/", prestamos.deleteAll);

    // Endpoint base
    app.use("/api/prestamos", router);
};
