const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Event = sequelize.define("Event", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  dateTime: {
    type: DataTypes.DATE,
    allowNull: false
  },

  location: {
    type: DataTypes.STRING,
    allowNull: false
  },

  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  poster: {
    type: DataTypes.STRING,
    allowNull: true
  },

  price: {
    type: DataTypes.FLOAT,
    allowNull: true,
    defaultValue: 0
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  latitude: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  longitude: {
    type: DataTypes.FLOAT,
    allowNull: true
  }
}, {
  timestamps: true
});

module.exports = Event;
