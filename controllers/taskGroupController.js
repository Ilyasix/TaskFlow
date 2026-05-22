const { TaskGroup } = require("../models");
const { deleteCache } = require("../utils/cache");

const TASKS_CACHE_KEY = "taskflow:tasks:list";

async function getTaskGroups(req, res) {
  const groups = await TaskGroup.findAll({
    order: [["id", "ASC"]]
  });
  res.json(groups);
}

async function createTaskGroup(req, res) {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ message: "name is required" });
  }

  const group = await TaskGroup.create({ name, description });
  await deleteCache(TASKS_CACHE_KEY);
  res.status(201).json(group);
}

module.exports = { getTaskGroups, createTaskGroup };
