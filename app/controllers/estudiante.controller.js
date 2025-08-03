const db = require("../models");
const Estudiante = db.estudiante;
const Op = db.Sequelize.Op;

// Crear un nuevo estudiante
exports.create = (req, res) => {
    if (!req.body.nombre || !req.body.carnet || !req.body.correo) {
        res.status(400).send({
            message: "Nombre, carnet y correo son obligatorios."
        });
        return;
    }

    const estudiante = {
        nombre: req.body.nombre,
        carnet: req.body.carnet,
        correo: req.body.correo
    };

    Estudiante.create(estudiante)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el Estudiante."
            });
        });
};

// Obtener todos los estudiantes (con filtro opcional por nombre)
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Estudiante.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al recuperar los estudiantes."
            });
        });
};

// Obtener un estudiante por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Estudiante.findByPk(id)
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: `Estudiante con id=${id} no encontrado.` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar Estudiante con id=" + id
            });
        });
};

// Actualizar estudiante por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Estudiante.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Estudiante actualizado correctamente." });
            else res.send({ message: `No se pudo actualizar Estudiante con id=${id}.` });
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar Estudiante con id=" + id });
        });
};

// Eliminar estudiante por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Estudiante.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Estudiante eliminado correctamente." });
            else res.send({ message: `No se pudo eliminar Estudiante con id=${id}.` });
        })
        .catch(err => {
            res.status(500).send({ message: "Error al eliminar Estudiante con id=" + id });
        });
};

// Eliminar todos los estudiantes
exports.deleteAll = (req, res) => {
    Estudiante.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} estudiantes fueron eliminados.` }))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar todos los estudiantes."
            });
        });
};
