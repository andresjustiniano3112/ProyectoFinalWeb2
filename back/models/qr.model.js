const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const QR = sequelize.define("QR", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
});

module.exports = QR;
