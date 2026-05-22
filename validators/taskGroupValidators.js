const { body } = require("express-validator");

const createTaskGroupValidator = [
  body("name").trim().isLength({ min: 2 }).withMessage("name must be at least 2 characters long"),
  body("description").optional().isLength({ max: 500 }).withMessage("description is too long")
];

module.exports = {
  createTaskGroupValidator
};
