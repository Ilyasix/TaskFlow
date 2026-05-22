const bcrypt = require("bcryptjs");
const { User, Task } = require("../models");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function getUsers(req, res) {
  const users = await User.findAll({
    attributes: {
      exclude: ["passwordHash", "refreshToken"]
    },
    include: [{ model: Task, as: "tasks" }],
    order: [["id", "ASC"]]
  });
  res.json(users);
}

async function createUser(req, res) {
  const { name, email, role, password } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "name and email are required" });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: "email format is invalid" });
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return res.status(409).json({ message: "user with this email already exists" });
  }

  const passwordHash = await bcrypt.hash(password || "password123", 10);

  const user = await User.create({
    name,
    email,
    role: role || "user",
    passwordHash
  });

  res.status(201).json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  });
}

module.exports = { getUsers, createUser };
