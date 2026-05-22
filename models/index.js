const sequelize = require("../config/database");
const User = require("./User");
const TaskGroup = require("./TaskGroup");
const Task = require("./Task");

User.hasMany(Task, {
  foreignKey: "user_id",
  as: "tasks"
});
Task.belongsTo(User, {
  foreignKey: "user_id",
  as: "assignee"
});

TaskGroup.hasMany(Task, {
  foreignKey: "task_group_id",
  as: "tasks"
});
Task.belongsTo(TaskGroup, {
  foreignKey: "task_group_id",
  as: "group"
});

module.exports = {
  sequelize,
  User,
  TaskGroup,
  Task
};
