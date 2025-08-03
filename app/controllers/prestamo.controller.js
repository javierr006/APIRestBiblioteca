const db = require("../models");
const Prestamo = db.prestamo;
const Libro = db.libro;
const Estudiante = db.estudiante;
const Op = db.Sequelize.Op;

// Crear un nuevo préstamo
exports.create = (req, res) => {
    if (!req.body.libroId || !req.body.estudianteId || !req.body.fechaPrestamo) {
        res.status(400).send({
            message: "Libro, Estudiante y Fecha de Préstamo son obligatorios."
        });
        return;
    }

    const prestamo = {
        libroId: req.body.libroId,
        estudianteId: req.body.estudianteId,
        fechaPrestamo: req.body.fechaPrestamo,
        fechaDevolucion: req.body.fechaDevolucion || null
    };

    Prestamo.create(prestamo)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el Préstamo."
            });
        });
};

// Obtener todos los préstamos con datos del libro y estudiante
exports.findAll = (req, res) => {
    Prestamo.findAll({
        include: [
            { model: Libro, as: "libro", attributes: ["titulo", "autor"] },
            { model: Estudiante, as: "estudiante", attributes: ["nombre", "carnet"] }
        ]
    })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al recuperar los préstamos."
            });
        });
};

// Obtener un préstamo por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id, {
        include: [
            { model: Libro, as: "libro", attributes: ["titulo"] },
            { model: Estudiante, as: "estudiante", attributes: ["nombre"] }
        ]
    })
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: `Préstamo con id=${id} no encontrado.` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar Préstamo con id=" + id
            });
        });
};

// Actualizar un préstamo por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Prestamo.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Préstamo actualizado correctamente." });
            else res.send({ message: `No se pudo actualizar Préstamo con id=${id}.` });
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar Préstamo con id=" + id });
        });
};

// Eliminar un préstamo por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Prestamo.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Préstamo eliminado correctamente." });
            else res.send({ message: `No se pudo eliminar Préstamo con id=${id}.` });
        })
        .catch(err => {
            res.status(500).send({ message: "Error al eliminar Préstamo con id=" + id });
        });
};

// Eliminar todos los préstamos
exports.deleteAll = (req, res) => {
    Prestamo.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} préstamos fueron eliminados.` }))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar todos los préstamos."
            });
        });
};
