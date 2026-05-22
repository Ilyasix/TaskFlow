const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
require("dotenv").config();

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function signAccessToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
}

function signRefreshToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

async function register(req, res) {
  const { name, email, password, confirmPassword, role } = req.body;

  if (!name || !email || !password || !confirmPassword) {
    return res.status(400).json({ message: "All registration fields are required" });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Email format is invalid" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters long" });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Password confirmation does not match" });
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return res.status(409).json({ message: "User with this email already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    role: role === "admin" ? "admin" : "user",
    passwordHash
  });

  return res.status(201).json({
    message: "Workspace member registered successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  await user.update({ refreshToken });

  return res.json({
    message: "Sign-in completed successfully",
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}

async function refresh(req, res) {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ message: "Refresh token is required" });
  }

  const user = await User.findOne({ where: { refreshToken } });
  if (!user) {
    return res.status(401).json({ message: "Refresh token is invalid" });
  }

  try {
    jwt.verify(refreshToken, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({ message: "Refresh token has expired" });
  }

  const accessToken = signAccessToken(user);
  return res.json({ accessToken });
}

async function logout(req, res) {
  const user = await User.findByPk(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.update({ refreshToken: null });
  return res.json({ message: "Session closed successfully" });
}

async function me(req, res) {
  const user = await User.findByPk(req.user.id, {
    attributes: ["id", "name", "email", "role", "createdAt", "updatedAt"]
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json(user);
}

async function updateProfile(req, res) {
  const user = await User.findByPk(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email } = req.body;

  if (email && !validateEmail(email)) {
    return res.status(400).json({ message: "Email format is invalid" });
  }

  if (email && email !== user.email) {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already in use" });
    }
  }

  await user.update({
    name: name ?? user.name,
    email: email ?? user.email
  });

  return res.json({
    message: "Profile updated successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}

async function changePassword(req, res) {
  const user = await User.findByPk(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    return res.status(400).json({ message: "Password fields are required" });
  }

  const passwordMatches = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!passwordMatches) {
    return res.status(401).json({ message: "Current password is incorrect" });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ message: "New password must be at least 6 characters long" });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({ message: "Password confirmation does not match" });
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await user.update({ passwordHash });

  return res.json({ message: "Password updated successfully" });
}

async function deleteAccount(req, res) {
  const user = await User.findByPk(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.destroy();
  return res.json({ message: "Account deleted successfully" });
}

module.exports = {
  register,
  login,
  refresh,
  logout,
  me,
  updateProfile,
  changePassword,
  deleteAccount
};
