// ================================================
// EduTutor - Backend API (Node.js + Express + MySQL)
// Compatible con Clever Cloud MySQL Add-on
// ================================================
// Instala dependencias:
//   npm install express mysql2 bcryptjs jsonwebtoken cors dotenv

require("dotenv").config();
const express = require("express");
const mysql   = require("mysql2/promise");
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const cors    = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ---- DB Pool (Clever Cloud env vars) ----
const pool = mysql.createPool({
  host:     process.env.MYSQL_ADDON_HOST     || "localhost",
  port:     process.env.MYSQL_ADDON_PORT     || 3306,
  user:     process.env.MYSQL_ADDON_USER     || "root",
  password: process.env.MYSQL_ADDON_PASSWORD || "",
  database: process.env.MYSQL_ADDON_DB       || "edututor",
  waitForConnections: true,
  connectionLimit: 10,
});

// ---- Auth Middleware ----
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token requerido" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "secret");
    next();
  } catch {
    res.status(401).json({ error: "Token inválido" });
  }
}

function role(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({ error: "Sin permisos" });
    next();
  };
}

// ================================================
// AUTH ROUTES
// ================================================

// POST /api/auth/login
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ? AND status = 'active'", [email]);
  if (!rows.length) return res.status(401).json({ error: "Credenciales incorrectas" });

  const user = rows[0];
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Credenciales incorrectas" });

  const token = jwt.sign(
    { id: user.id, role: user.role, name: user.name, email: user.email },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "8h" }
  );
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar } });
});

// POST /api/auth/register
app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, role = "student" } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const avatar = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  try {
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)",
      [name, email, hash, role, avatar]
    );
    res.json({ message: "Usuario registrado", id: result.insertId });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ error: "El correo ya está registrado" });
    throw err;
  }
});

// ================================================
// USERS ROUTES
// ================================================

// GET /api/users  (admin only)
app.get("/api/users", auth, role("admin"), async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id, name, email, role, avatar, status, created_at FROM users ORDER BY created_at DESC"
  );
  res.json(rows);
});

// PUT /api/users/:id/status  (admin)
app.put("/api/users/:id/status", auth, role("admin"), async (req, res) => {
  const { status } = req.body;
  await pool.query("UPDATE users SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ message: "Estado actualizado" });
});

// DELETE /api/users/:id  (admin)
app.delete("/api/users/:id", auth, role("admin"), async (req, res) => {
  await pool.query("DELETE FROM users WHERE id = ?", [req.params.id]);
  res.json({ message: "Usuario eliminado" });
});

// ================================================
// TEACHERS ROUTES
// ================================================

// GET /api/teachers  (public)
app.get("/api/teachers", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT u.id, u.name, u.email, u.avatar, u.status,
           tp.subject, tp.bio, tp.rating, tp.total_sessions, tp.price_per_hour
    FROM users u
    JOIN teacher_profiles tp ON u.id = tp.user_id
    WHERE u.role = 'teacher' AND u.status = 'active'
    ORDER BY tp.rating DESC
  `);
  res.json(rows);
});

// GET /api/teachers/:id/availability
app.get("/api/teachers/:id/availability", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM availability WHERE teacher_id = ? AND is_active = 1 ORDER BY FIELD(day_of_week,'Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'), start_time",
    [req.params.id]
  );
  res.json(rows);
});

// POST /api/teachers/:id/availability  (teacher)
app.post("/api/teachers/:id/availability", auth, role("teacher"), async (req, res) => {
  const { day_of_week, start_time, end_time } = req.body;
  await pool.query(
    "INSERT INTO availability (teacher_id, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?)",
    [req.params.id, day_of_week, start_time, end_time]
  );
  res.json({ message: "Horario agregado" });
});

// DELETE /api/teachers/availability/:id  (teacher)
app.delete("/api/teachers/availability/:id", auth, role("teacher"), async (req, res) => {
  await pool.query("DELETE FROM availability WHERE id = ?", [req.params.id]);
  res.json({ message: "Horario eliminado" });
});

// ================================================
// SESSIONS ROUTES
// ================================================

// GET /api/sessions  (filtered by role)
app.get("/api/sessions", auth, async (req, res) => {
  let query = "SELECT * FROM v_sessions_full";
  const params = [];
  if (req.user.role === "student") {
    query += " WHERE student_id = ?"; // add student_id to view or use base query
    params.push(req.user.id);
  } else if (req.user.role === "teacher") {
    query += " WHERE teacher_id = ?";
    params.push(req.user.id);
  }
  query += " ORDER BY session_date DESC, session_time DESC";
  const [rows] = await pool.query(query, params);
  res.json(rows);
});

// POST /api/sessions  (student)
app.post("/api/sessions", auth, role("student"), async (req, res) => {
  const { teacher_id, subject, session_date, session_time, notes } = req.body;
  try {
    const [result] = await pool.query(
      "CALL sp_create_session(?, ?, ?, ?, ?, ?)",
      [req.user.id, teacher_id, subject, session_date, session_time, notes]
    );
    res.json({ message: "Sesión reservada", session_id: result[0][0].session_id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/sessions/:id/status  (teacher or admin)
app.put("/api/sessions/:id/status", auth, role("teacher", "admin"), async (req, res) => {
  const { status } = req.body;
  await pool.query("UPDATE sessions SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ message: "Estado actualizado" });
});

// DELETE /api/sessions/:id  (student cancels own)
app.delete("/api/sessions/:id", auth, async (req, res) => {
  await pool.query(
    "UPDATE sessions SET status = 'cancelled' WHERE id = ? AND (student_id = ? OR ? = 'admin')",
    [req.params.id, req.user.id, req.user.role]
  );
  res.json({ message: "Sesión cancelada" });
});

// ================================================
// REVIEWS ROUTES
// ================================================

// POST /api/reviews  (student)
app.post("/api/reviews", auth, role("student"), async (req, res) => {
  const { session_id, teacher_id, rating, comment } = req.body;
  await pool.query(
    "INSERT INTO reviews (session_id, student_id, teacher_id, rating, comment) VALUES (?, ?, ?, ?, ?)",
    [session_id, req.user.id, teacher_id, rating, comment]
  );
  await pool.query("CALL sp_update_teacher_rating(?)", [teacher_id]);
  res.json({ message: "Reseña guardada" });
});

// ================================================
// REPORTS ROUTES  (admin)
// ================================================

app.get("/api/reports/summary", auth, role("admin"), async (req, res) => {
  const [[{ total_users }]] = await pool.query("SELECT COUNT(*) AS total_users FROM users WHERE role != 'admin'");
  const [[{ total_sessions }]] = await pool.query("SELECT COUNT(*) AS total_sessions FROM sessions");
  const [[{ completed }]] = await pool.query("SELECT COUNT(*) AS completed FROM sessions WHERE status = 'completed'");
  const [[{ avg_rating }]] = await pool.query("SELECT ROUND(AVG(rating),2) AS avg_rating FROM reviews");
  res.json({ total_users, total_sessions, completed, avg_rating });
});

// ================================================
// START
// ================================================
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`EduTutor API running on port ${PORT}`));
