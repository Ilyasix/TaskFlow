const { Task, User, TaskGroup } = require("../models");
const { getCache, setCache, deleteCache } = require("../utils/cache");

const TASKS_CACHE_KEY = "taskflow:tasks:list";

async function getTasks(req, res) {
  const cachedTasks = await getCache(TASKS_CACHE_KEY);

  if (cachedTasks) {
    return res.json({
      source: "cache",
      data: cachedTasks
    });
  }

  const tasks = await Task.findAll({
    include: [
      { model: User, as: "assignee", attributes: ["id", "name", "email", "role"] },
      { model: TaskGroup, as: "group", attributes: ["id", "name", "description"] }
    ],
    order: [["id", "ASC"]]
  });
  await setCache(TASKS_CACHE_KEY, tasks, 120);
  res.json({
    source: "database",
    data: tasks
  });
}

async function createTask(req, res) {
  const { title, description, status, priority, attachmentUrl, userId, taskGroupId } = req.body;
  if (!title || !status || !priority || !userId || !taskGroupId) {
    return res.status(400).json({
      message: "title, status, priority, userId and taskGroupId are required"
    });
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    attachmentUrl,
    user_id: userId,
    task_group_id: taskGroupId
  });

  const created = await Task.findByPk(task.id, {
    include: [
      { model: User, as: "assignee", attributes: ["id", "name", "email", "role"] },
      { model: TaskGroup, as: "group", attributes: ["id", "name", "description"] }
    ]
  });

  await deleteCache(TASKS_CACHE_KEY);
  res.status(201).json(created);
}

async function updateTask(req, res) {
  const task = await Task.findByPk(req.params.id);
  if (!task) {
    return res.status(404).json({ message: "task not found" });
  }

  const { title, description, status, priority, attachmentUrl, userId, taskGroupId } = req.body;

  await task.update({
    title: title ?? task.title,
    description: description ?? task.description,
    status: status ?? task.status,
    priority: priority ?? task.priority,
    attachmentUrl: attachmentUrl ?? task.attachmentUrl,
    user_id: userId ?? task.user_id,
    task_group_id: taskGroupId ?? task.task_group_id
  });

  const updated = await Task.findByPk(task.id, {
    include: [
      { model: User, as: "assignee", attributes: ["id", "name", "email", "role"] },
      { model: TaskGroup, as: "group", attributes: ["id", "name", "description"] }
    ]
  });
  await deleteCache(TASKS_CACHE_KEY);
  res.json(updated);
}

async function deleteTask(req, res) {
  const deleted = await Task.destroy({ where: { id: req.params.id } });
  if (!deleted) {
    return res.status(404).json({ message: "task not found" });
  }
  await deleteCache(TASKS_CACHE_KEY);
  res.json({ message: "task deleted" });
}

module.exports = { getTasks, createTask, updateTask, deleteTask };
