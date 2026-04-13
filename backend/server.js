// server.js (replacement - ESM)
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// ---------- API routes (your existing routers should go here) ----------
// Example placeholder - replace with your real router import
// import apiRouter from './routes/api.js';
// app.use('/api', apiRouter);

// If you don't have a router file, keep a simple test route:
app.get("/api/ping", (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// ---------- Serve frontend build ----------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// frontend is sibling of backend, so go up one level
const frontendDist = path.join(__dirname, "..", "frontend", "dist");

// Serve static files from the frontend build folder if it exists
app.use(express.static(frontendDist));

// SPA fallback middleware — serve index.html for any non-API GET request
app.use((req, res, next) => {
  // Only handle GET requests for non-API routes
  if (req.method !== "GET") return next();
  if (req.path.startsWith("/api")) return next();

  // Resolve the index.html path
  const indexHtml = path.join(frontendDist, "index.html");
  res.sendFile(indexHtml, (err) => {
    if (err) {
      // If file not found, pass control to next error handler
      next(err);
    }
  });
});

// ---------- Start server & connect to MongoDB ----------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || "";

async function start() {
  try {
    if (!MONGO_URI) {
      console.warn("MONGO_URI not set — server will still start but DB will not connect.");
    } else {
      await mongoose.connect(MONGO_URI);
      console.log("Connected to MongoDB");
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Startup error:", err.message || err);
    process.exit(1);
  }
}

start();
