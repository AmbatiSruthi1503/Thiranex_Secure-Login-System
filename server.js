require("dotenv").config();

const express = require("express");
const session = require("express-session");

const authRoutes = require("./routes/auth");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60
    }
  })
);

app.set("view engine", "ejs");

app.use("/", authRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});