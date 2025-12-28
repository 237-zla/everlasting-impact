const bcrypt = require("bcryptjs");
const db = require("./db");

const username = "admin";
const password = "admin123";

const hashed = bcrypt.hashSync(password, 10);

db.run(
  "INSERT INTO users (username, password) VALUES (?, ?)",
  [username, hashed],
  () => console.log("Admin créé - createAdmin.js:12")
);
