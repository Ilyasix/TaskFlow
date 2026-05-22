const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const TaskGroup = sequelize.define(
  "TaskGroup",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    tableName: "task_groups",
    underscored: true
  }
);

module.exports = TaskGroup;
