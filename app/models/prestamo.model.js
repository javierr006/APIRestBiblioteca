module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
        fechaPrestamo: {
            type: Sequelize.STRING
        },
        fechaDevolucion: {
            type: Sequelize.STRING
        }
    });
    return Prestamo;
};
