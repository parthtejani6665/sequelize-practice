const { Sequelize  } = require("sequelize");

const sequelize = new Sequelize(
  "mydb",      // database name
  "postgres",    // username
  "Sarvadhi@2025",    // password
  { 
    host: "localhost",
    dialect: "postgres",
    logging: false
  }
);

module.exports = sequelize;