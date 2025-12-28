const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();
const SECRET = "EVERLASTING_SECRET";

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username = ?",
    [username],
    (err, user) => {
      if (!user) return res.status(401).json({ message: "Refusé" });

      if (!bcrypt.compareSync(password, user.password))
        return res.status(401).json({ message: "Mot de passe incorrect" });

      const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "2h" });
      res.json({ token });
    }
  );
});

module.exports = router;
