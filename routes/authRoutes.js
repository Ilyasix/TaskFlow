const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");
const { registerValidator, loginValidator } = require("../validators/authValidators");
const {
  register,
  login,
  refresh,
  logout,
  me,
  updateProfile,
  changePassword,
  deleteAccount
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerValidator, validationMiddleware, register);
router.post("/login", loginValidator, validationMiddleware, login);
router.post("/refresh", refresh);
router.post("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, me);
router.put("/profile", authMiddleware, updateProfile);
router.put("/change-password", authMiddleware, changePassword);
router.delete("/delete-account", authMiddleware, deleteAccount);

module.exports = router;
