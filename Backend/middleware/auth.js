const jwt = require("jsonwebtoken");
const SECRET = "EVERLASTING_SECRET";

module.exports = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(403).json({ message: "Accès refusé" });

  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(403).json({ message: "Token invalide" });
  }
};
