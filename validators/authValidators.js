const { body } = require("express-validator");

const registerValidator = [
  body("name").trim().isLength({ min: 2 }).withMessage("name must be at least 2 characters long"),
  body("email").isEmail().withMessage("email must be valid"),
  body("password").isLength({ min: 6 }).withMessage("password must be at least 6 characters long"),
  body("confirmPassword").notEmpty().withMessage("confirmPassword is required")
];

const loginValidator = [
  body("email").isEmail().withMessage("email must be valid"),
  body("password").notEmpty().withMessage("password is required")
];

module.exports = {
  registerValidator,
  loginValidator
};
