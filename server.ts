
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  let db_devices = [
    { 
        "id": "d501", "name": "OPM-Unknown1", "ipAddress": "10.5.5.1", "type": "Server", 
        "vendor": "Unknown", "model": "Unknown", "category": "Unknown", 
        "managedState": "Approved", "healthStatus": "UnManaged", "interfaces": 0, 
        "discoveredTime": "195 days ago", "lastModifiedBy": "Admin User" 
    },
    { 
        "id": "d502", "name": "OPM-RAID2", "ipAddress": "10.5.5.10", "type": "Server", 
        "vendor": "NetApp", "model": "E2X00", "category": "RAID", 
        "managedState": "Approved", "healthStatus": "Critical", "interfaces": 0, 
        "discoveredTime": "1 year ago", "lastModifiedBy": "Admin User" 
    }
  ];

  // API Routes
  app.get("/api/devices", (req, res) => {
    res.json(db_devices);
  });

  app.patch("/api/devices/:id", (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const index = db_devices.findIndex(d => d.id === id);
    if (index !== -1) {
      db_devices[index] = { ...db_devices[index], ...updates };
      res.json(db_devices[index]);
    } else {
      res.status(404).json({ detail: "Device not found" });
    }
  });

  app.delete("/api/devices/:id", (req, res) => {
    const { id } = req.params;
    const index = db_devices.findIndex(d => d.id === id);
    if (index !== -1) {
      db_devices.splice(index, 1);
      res.status(204).send();
    } else {
      res.status(404).json({ detail: "Device not found" });
    }
  });

  app.post("/api/discovery/run", (req, res) => {
    const config = req.body;
    const task_name = config.name || "Unnamed Task";
    
    // Simulate discovery in background
    setTimeout(() => {
      const new_id = Math.random().toString(36).substring(2, 10);
      db_devices.push({
        "id": new_id, 
        "name": `DISCOVERED-${new_id}`, 
        "ipAddress": "192.168.1.50", 
        "type": "Switch", 
        "vendor": "Cisco", 
        "model": "Catalyst", 
        "category": "Network", 
        "managedState": "Pending", 
        "healthStatus": "Clear", 
        "interfaces": 24, 
        "discoveredTime": "Just now",
        "lastModifiedBy": undefined
      });
    }, 5000);

    res.json({ message: "Discovery task initiated", task: task_name });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    if (email === "admin@cloudguard.io" && password === "password123") {
      res.json({ id: "1", name: "Admin User", email, role: "Admin", token: "mock-token" });
    } else {
      res.status(401).json({ detail: "Invalid credentials" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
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
