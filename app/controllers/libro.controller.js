// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Libro = db.libro;
const Op = db.Sequelize.Op;

// Create and Save a new book
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el titulo, de lo contrario returna error
    if (!req.body.titulo) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Book, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const libro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anioPublicacion: req.body.anioPublicacion, 
        genero: req.body.genero,
        // utilizando ? nos ayuda a indicar que el paramatro puede ser opcional dado que si no viene, le podemos asignar un valor default
        disponible: req.body.disponible ? req.body.disponible : false
    };

    // Save a new Book into the database
    Libro.create(libro)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.disponible(500).send({
                message:
                    err.message || "Some error occurred while creating the Book."
            });
        });
};

// Retrieve all Books from the database.
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Libro.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.disponible(500).send({
                message:
                    err.message || "Some error occurred while retrieving books."
            });
        });
};

// Find a single Tutorial with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Libro.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.disponible(500).send({
                message: "Error retrieving Book with id=" + id
            });
        });
};

// Update a Tutorial by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Libro.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Book with id=${id}. Maybe the Book was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.disponible(500).send({
                message: "Error updating Book with id=" + id
            });
        });
};

// Delete a Book with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Libro.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Book was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Book with id=${id}. El libro no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.disponible(500).send({
                message: "Could not delete Tutorial with id=" + id
            });
        });
};

// Delete all Books from the database.
exports.deleteAll = (req, res) => {
    Cliente.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Book were deleted successfully!` });
        })
        .catch(err => {
            res.disponible(500).send({
                message:
                    err.message || "Some error occurred while removing all Books."
            });
        });
};

// find all active books, basado en el atributo status vamos a buscar que solo los libros activos
exports.findAllStatus = (req, res) => {
    Cliente.findAll({ where: { status: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Book."
            });
        }); 
};      