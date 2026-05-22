const { body } = require("express-validator");

const createTaskValidator = [
  body("title").trim().isLength({ min: 3 }).withMessage("title must be at least 3 characters long"),
  body("status").trim().notEmpty().withMessage("status is required"),
  body("priority").trim().notEmpty().withMessage("priority is required"),
  body("userId").isInt({ min: 1 }).withMessage("userId must be a positive integer"),
  body("taskGroupId").isInt({ min: 1 }).withMessage("taskGroupId must be a positive integer")
];

const updateTaskValidator = [
  body("title").optional().trim().isLength({ min: 3 }).withMessage("title must be at least 3 characters long"),
  body("userId").optional().isInt({ min: 1 }).withMessage("userId must be a positive integer"),
  body("taskGroupId").optional().isInt({ min: 1 }).withMessage("taskGroupId must be a positive integer")
];

module.exports = {
  createTaskValidator,
  updateTaskValidator
};
