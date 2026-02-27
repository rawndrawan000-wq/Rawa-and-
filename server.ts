import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize SQLite Database
  const db = await open({
    filename: "./database.sqlite",
    driver: sqlite3.Database,
  });

  // Create tables if they don't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      identifier TEXT UNIQUE,
      password TEXT,
      availableBalance REAL DEFAULT 0,
      purchasedProjects TEXT DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS deposit_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      identifier TEXT,
      amount TEXT,
      network TEXT,
      timestamp INTEGER,
      status TEXT DEFAULT 'PENDING'
    );

    CREATE TABLE IF NOT EXISTS withdraw_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      identifier TEXT,
      amount TEXT,
      address TEXT,
      network TEXT,
      timestamp INTEGER,
      status TEXT DEFAULT 'PENDING'
    );
  `);

  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Rabeerabeess11qwer#$110077";

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Admin: Get all data
  app.post("/api/admin/data", async (req, res) => {
    const { password } = req.body;
    if (password !== ADMIN_PASSWORD) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    try {
      const users = await db.all("SELECT * FROM users");
      const depositRequests = await db.all("SELECT * FROM deposit_requests ORDER BY timestamp DESC");
      const withdrawRequests = await db.all("SELECT * FROM withdraw_requests ORDER BY timestamp DESC");

      // Parse purchasedProjects JSON string back to array
      const parsedUsers = users.map(u => ({
        ...u,
        purchasedProjects: JSON.parse(u.purchasedProjects)
      }));

      res.json({ 
        success: true, 
        users: parsedUsers,
        depositRequests,
        withdrawRequests
      });
    } catch (err) {
      res.status(500).json({ success: false, message: "Database error" });
    }
  });

  // Admin: Update user balance
  app.post("/api/admin/update-balance", async (req, res) => {
    const { password, identifier, amount } = req.body;
    if (password !== ADMIN_PASSWORD) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    try {
      const result = await db.run(
        "UPDATE users SET availableBalance = ? WHERE LOWER(identifier) = LOWER(?)",
        [parseFloat(amount), identifier]
      );

      if (result.changes && result.changes > 0) {
        return res.json({ success: true });
      }
      res.status(404).json({ success: false, message: "User not found" });
    } catch (err) {
      res.status(500).json({ success: false, message: "Database error" });
    }
  });

  app.post("/api/login", async (req, res) => {
    const { identifier, password } = req.body;
    const userKey = identifier.toLowerCase();

    try {
      let user = await db.get("SELECT * FROM users WHERE LOWER(identifier) = ?", [userKey]);

      if (user) {
        if (user.password === password) {
          return res.json({ 
            success: true, 
            user: {
              ...user,
              purchasedProjects: JSON.parse(user.purchasedProjects)
            } 
          });
        } else {
          return res.status(401).json({ success: false, message: "كلمة المرور خاطئة" });
        }
      }

      // Create new user if not exists
      const newUser = {
        id: Math.floor(100000 + Math.random() * 900000).toString(),
        identifier,
        password,
        availableBalance: 0,
        purchasedProjects: '[]'
      };

      await db.run(
        "INSERT INTO users (id, identifier, password, availableBalance, purchasedProjects) VALUES (?, ?, ?, ?, ?)",
        [newUser.id, newUser.identifier, newUser.password, newUser.availableBalance, newUser.purchasedProjects]
      );

      res.json({ 
        success: true, 
        user: {
          ...newUser,
          purchasedProjects: []
        } 
      });
    } catch (err) {
      res.status(500).json({ success: false, message: "Database error" });
    }
  });

  app.post("/api/sync", async (req, res) => {
    const { identifier, availableBalance, purchasedProjects } = req.body;
    const userKey = identifier.toLowerCase();

    try {
      const result = await db.run(
        "UPDATE users SET availableBalance = ?, purchasedProjects = ? WHERE LOWER(identifier) = ?",
        [availableBalance, JSON.stringify(purchasedProjects), userKey]
      );

      if (result.changes && result.changes > 0) {
        return res.json({ success: true });
      }
      res.status(404).json({ success: false, message: "User not found" });
    } catch (err) {
      res.status(500).json({ success: false, message: "Database error" });
    }
  });

  app.post("/api/deposit-request", async (req, res) => {
    const { identifier, amount, network } = req.body;
    try {
      await db.run(
        "INSERT INTO deposit_requests (identifier, amount, network, timestamp) VALUES (?, ?, ?, ?)",
        [identifier, amount, network, Date.now()]
      );
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ success: false, message: "Database error" });
    }
  });

  app.post("/api/withdraw-request", async (req, res) => {
    const { identifier, amount, address, network } = req.body;
    try {
      await db.run(
        "INSERT INTO withdraw_requests (identifier, amount, address, network, timestamp) VALUES (?, ?, ?, ?, ?)",
        [identifier, amount, address, network, Date.now()]
      );
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ success: false, message: "Database error" });
    }
  });

  // Serve static files from public directory
  app.use(express.static(path.join(__dirname, "public")));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production build
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
