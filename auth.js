const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();

// Temporary users storage
let users = [];

// Home
router.get("/", (req, res) => {
  res.redirect("/login");
});

// Register Page
router.get("/register", (req, res) => {
  res.render("register");
});

// Login Page
router.get("/login", (req, res) => {
  res.render("login");
});

// Register User
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  // Check if user exists
  const existingUser = users.find(
    (user) => user.username === username
  );

  if (existingUser) {
    return res.send("User already exists");
  }

  // Hash Password
  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    username,
    password: hashedPassword
  });

  res.redirect("/login");
});

// Login User
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username
  );

  if (!user) {
    return res.send("User not found");
  }

  const match = await bcrypt.compare(
    password,
    user.password
  );

  if (!match) {
    return res.send("Invalid Password");
  }

  req.session.user = username;

  res.redirect("/dashboard");
});

// Dashboard
router.get("/dashboard", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  res.render("dashboard", {
    user: req.session.user
  });
});

// Logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;