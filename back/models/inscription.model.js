const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Inscription = sequelize.define("Inscription", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  status: {
    type: DataTypes.ENUM("PENDING", "APPROVED", "REJECTED", "ENTERED"),
    defaultValue: "PENDING"
  },

  paymentProof: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  timestamps: true
});

module.exports = Inscription;
