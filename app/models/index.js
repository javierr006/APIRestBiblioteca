// Importamos la configuración de la BD
const dbConfig = require("../config/db.config.js");
// Importamos Sequelize (ORM)
const Sequelize = require("sequelize");

// Inicializamos Sequelize con la configuración
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

// Creamos un objeto db para exportar
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importamos los modelos
db.libro = require("./libro.model.js")(sequelize, Sequelize);
db.estudiante = require("./estudiante.model.js")(sequelize, Sequelize);
db.prestamo = require("./prestamo.model.js")(sequelize, Sequelize);

// Definimos las asociaciones
db.libro.hasMany(db.prestamo, { foreignKey: "libroId", as: "prestamos" });
db.estudiante.hasMany(db.prestamo, { foreignKey: "estudianteId", as: "prestamos" });

db.prestamo.belongsTo(db.libro, { foreignKey: "libroId", as: "libro" });
db.prestamo.belongsTo(db.estudiante, { foreignKey: "estudianteId", as: "estudiante" });

// Exportamos db para usarlo en los controladores y rutas
module.exports = db;
