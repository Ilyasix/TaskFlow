const express = require("express");
const { getTaskGroups, createTaskGroup } = require("../controllers/taskGroupController");
const authMiddleware = require("../middleware/authMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");
const { createTaskGroupValidator } = require("../validators/taskGroupValidators");

const router = express.Router();
router.get("/", getTaskGroups);
router.post("/", authMiddleware, createTaskGroupValidator, validationMiddleware, createTaskGroup);

module.exports = router;
