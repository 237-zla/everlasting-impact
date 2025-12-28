const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const db = require("./db");
const auth = require("./middleware/auth");
const authRoutes = require("./routes/auth");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

/* POSTS */
app.post("/api/posts", auth, upload.single("media"), (req, res) => {
  const { title, content } = req.body;
  const media = req.file ? req.file.filename : null;

  db.run(
    "INSERT INTO posts (title, content, media) VALUES (?, ?, ?)",
    [title, content, media],
    () => res.json({ message: "Article publié" })
  );
});

app.get("/api/posts", (req, res) => {
  db.all("SELECT * FROM posts ORDER BY created_at DESC", (err, rows) =>
    res.json(rows)
  );
});

app.delete("/api/posts/:id", auth, (req, res) => {
  db.run("DELETE FROM posts WHERE id = ?", [req.params.id]);
  res.json({ message: "Supprimé" });
});

/* LIKES */
app.post("/api/like/:id", (req, res) => {
  db.run("INSERT INTO likes (post_id) VALUES (?)", [req.params.id]);
  res.json({ message: "Like ajouté" });
});

/* COMMENTS */
app.post("/api/comment/:id", (req, res) => {
  const { author, comment } = req.body;
  db.run(
    "INSERT INTO comments (post_id, author, comment) VALUES (?, ?, ?)",
    [req.params.id, author, comment]
  );
  res.json({ message: "Commentaire ajouté" });
});

app.get("/api/comments/:id", (req, res) => {
  db.all(
    "SELECT * FROM comments WHERE post_id = ?",
    [req.params.id],
    (err, rows) => res.json(rows)
  );
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log("Serveur lancé sur le port - server.js:74" + PORT)
);
