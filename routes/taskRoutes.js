const express = require("express");
const { getTasks, createTask, updateTask, deleteTask } = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");
const { createTaskValidator, updateTaskValidator } = require("../validators/taskValidators");

const router = express.Router();
router.get("/", getTasks);
router.post("/", authMiddleware, createTaskValidator, validationMiddleware, createTask);
router.put("/:id", authMiddleware, updateTaskValidator, validationMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;
