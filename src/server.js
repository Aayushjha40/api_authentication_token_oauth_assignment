import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "development-only-change-me";

const users = [
  {
    id: 1,
    username: "student",
    passwordHash: bcrypt.hashSync("password123", 10),
    role: "student",
  },
];

const notes = [
  { id: 1, ownerId: 1, title: "API Security", content: "Use authentication and authorization." },
  { id: 2, ownerId: 1, title: "Postman Test", content: "Send the JWT as a Bearer token." },
];

function authenticateToken(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Missing Bearer token.",
    });
  }

  const token = header.slice("Bearer ".length);

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Invalid or expired token.",
    });
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      return res.status(403).json({
        error: "Forbidden",
        message: `Role '${role}' is required.`,
      });
    }
    next();
  };
}

app.get("/", (req, res) => {
  res.json({
    project: "API Authentication Demo",
    message: "Token-based authentication with JWT",
    endpoints: {
      login: "POST /api/login",
      profile: "GET /api/profile",
      notes: "GET /api/notes",
      admin: "GET /api/admin",
    },
  });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Username and password are required.",
    });
  }

  const user = users.find((item) => item.username === username);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Invalid username or password.",
    });
  }

  const token = jwt.sign(
    { sub: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "30m" }
  );

  res.json({
    message: "Login successful",
    token,
    tokenType: "Bearer",
    expiresIn: "30m",
  });
});

app.get("/api/profile", authenticateToken, (req, res) => {
  res.json({
    message: "Authenticated request successful",
    user: req.user,
  });
});

app.get("/api/notes", authenticateToken, (req, res) => {
  const userNotes = notes.filter((note) => note.ownerId === Number(req.user.sub));
  res.json({
    count: userNotes.length,
    notes: userNotes,
  });
});

app.get("/api/admin", authenticateToken, requireRole("admin"), (req, res) => {
  res.json({
    message: "You reached an admin-only endpoint.",
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested endpoint does not exist.",
  });
});

app.listen(PORT, () => {
  console.log(`API Authentication Demo running at http://localhost:${PORT}`);
});
