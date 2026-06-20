/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import apiRouter from "./server/routes/planRoutes";

// Load environment variables early
dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();

  // Middleware for parsing JSON is active before mounting routes
  app.use(express.json());

  // Mount modular API routes
  app.use("/api", apiRouter);

  // Integrate Vite dev middleware or serve production dist
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting full-stack server under DEVELOPMENT mode with active HMR-proxying...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting full-stack server under PRODUCTION static assets delivery mode...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files from dist directory
    app.use(express.static(distPath));
    
    // Catch-all route to serve the built index.html for SPA architecture
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Cooking Planner is listening actively on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Critical: Failed to boot cooking designer server backend:", error);
  process.exit(1);
});
