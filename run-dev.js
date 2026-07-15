#!/usr/bin/env node
/**
 * PPMS Development Runner
 * Starts both backend and frontend servers
 * Run: node run-dev.js  OR  npm start  OR  npm run dev
 */

const { spawn, execSync } = require("child_process");
const path = require("path");

const NODE =
  "C:\\Program Files\\Microsoft Visual Studio\\18\\Community\\MSBuild\\Microsoft\\VisualStudio\\NodeJs\\node.exe";
const PPMS_ROOT = __dirname;
const SERVER_DIR = path.join(PPMS_ROOT, "server");
const CLIENT_DIR = path.join(PPMS_ROOT, "client");
const fs = require("fs");
// Auto-install client deps if node_modules/vite missing (OneDrive removes node_modules)
const CLIENT_VITE = path.join(
  CLIENT_DIR,
  "node_modules",
  "vite",
  "bin",
  "vite.js",
);
if (!fs.existsSync(CLIENT_VITE)) {
  console.log("⚙️  Installing client dependencies...");
  try {
    execSync("npm install --no-workspaces", {
      cwd: CLIENT_DIR,
      stdio: "inherit",
    });
  } catch (e) {
    console.error("npm install failed:", e.message);
  }
}
const ROOT_VITE = path.join(
  PPMS_ROOT,
  "node_modules",
  "vite",
  "bin",
  "vite.js",
);
const VITE_BIN = fs.existsSync(CLIENT_VITE) ? CLIENT_VITE : ROOT_VITE;
const SERVER_INDEX = path.join(SERVER_DIR, "src", "index.js");

console.log("==============================================");
console.log("  NTT DATA - PPMS Development Server");
console.log("==============================================");
console.log("");

// Start Backend
console.log("▶ Starting Backend API (port 5000)...");
const backend = spawn(NODE, [SERVER_INDEX], {
  cwd: SERVER_DIR,
  stdio: "pipe",
  env: { ...process.env },
});

backend.stdout.on("data", (data) => {
  process.stdout.write(`[SERVER] ${data}`);
});
backend.stderr.on("data", (data) => {
  process.stderr.write(`[SERVER ERR] ${data}`);
});
backend.on("close", (code) => {
  console.log(`[SERVER] exited with code ${code}`);
});

// Start Frontend after a small delay
setTimeout(() => {
  console.log("▶ Starting Frontend (port 3000)...");
  const viteConfig = path.join(CLIENT_DIR, "vite.config.js");
  const frontend = spawn(
    NODE,
    [VITE_BIN, "--config", viteConfig, "--port", "3000"],
    {
      cwd: CLIENT_DIR,
      stdio: "pipe",
      env: { ...process.env },
    },
  );

  frontend.stdout.on("data", (data) => {
    const str = data.toString();
    process.stdout.write(`[CLIENT] ${str}`);
    if (str.includes("localhost:3000")) {
      console.log("");
      console.log("==============================================");
      console.log("  ✅ PPMS is running!");
      console.log("  Frontend: http://localhost:3000");
      console.log("  Backend:  http://localhost:5000");
      console.log("  Login with your Changepoint credentials");
      console.log("==============================================");
    }
  });
  frontend.stderr.on("data", (data) => {
    process.stderr.write(`[CLIENT ERR] ${data}`);
  });
  frontend.on("close", (code) => {
    console.log(`[CLIENT] exited with code ${code}`);
  });
}, 2000);

process.on("SIGINT", () => {
  console.log("\nShutting down PPMS...");
  backend.kill();
  process.exit(0);
});
