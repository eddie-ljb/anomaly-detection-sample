import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// nötig, um __dirname mit ES Modules zu bauen
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());

// statische Dateien aus /public ausliefern
app.use(express.static(path.join(__dirname, "public")));

// Root-Route (liefert index.html)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// simple API zum Beobachten im Log / in Grafana
app.get("/api", (req, res) => {
  console.log("API hit at", new Date().toISOString());
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Login-Route für Brute-Force-Demo
app.post("/login", (req, res) => {
  console.log("Login attempt", new Date().toISOString());
  // absichtlich immer "falsch"
  res.status(401).json({ message: "invalid credentials" });
});

// Fallback für alles andere -> 404
app.use((req, res) => {
  console.log("404 for", req.method, req.url);
  res.status(404).send("Not found");
});

// Server starten
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Anomaly demo server running on http://localhost:${PORT}`);
});
