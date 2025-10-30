import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown
  }
}
app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  try {
    console.log("🚀 Starting NisargVEDA application...");
    console.log(`📍 Environment: ${app.get("env")}`);
    
    // Check critical environment variables
    const criticalVars = {
      DATABASE_URL: !!process.env.DATABASE_URL,
      SESSION_SECRET: !!process.env.SESSION_SECRET,
      ADMIN_API_KEY: !!process.env.ADMIN_API_KEY,
      OPENAI_API_KEY: !!process.env.OPENAI_API_KEY,
    };
    
    console.log("🔐 Environment variables status:");
    Object.entries(criticalVars).forEach(([key, present]) => {
      const icon = present ? "✓" : "✗";
      const status = present ? "present" : "missing";
      console.log(`  ${icon} ${key}: ${status}`);
    });

    // Warn about optional missing variables
    if (!criticalVars.OPENAI_API_KEY) {
      console.warn("⚠️  Warning: OPENAI_API_KEY not set - chat feature will be disabled");
    }

    console.log("📡 Registering routes...");
    const server = await registerRoutes(app);
    console.log("✓ Routes registered successfully");

    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";

      console.error(`❌ Error: ${status} - ${message}`);
      res.status(status).json({ message });
    });

    // importantly only setup vite in development and after
    // setting up all the other routes so the catch-all route
    // doesn't interfere with the other routes
    if (app.get("env") === "development") {
      console.log("🔧 Setting up Vite development server...");
      await setupVite(app, server);
      console.log("✓ Vite development server ready");
    } else {
      console.log("📦 Serving static files...");
      serveStatic(app);
      console.log("✓ Static files ready");
    }

    // ALWAYS serve the app on the port specified in the environment variable PORT
    // Other ports are firewalled. Default to 5000 if not specified.
    // this serves both the API and the client.
    // It is the only port that is not firewalled.
    const port = parseInt(process.env.PORT || '5000', 10);
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      console.log(`✅ Server successfully started!`);
      log(`serving on port ${port}`);
      console.log(`🌐 Application ready at http://0.0.0.0:${port}`);
    });
  } catch (error) {
    console.error("💥 Fatal error during startup:");
    console.error(error);
    
    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Stack trace:", error.stack);
    }
    
    console.error("\n❌ Application failed to start. Please check the errors above.");
    console.error("Common issues:");
    console.error("  - Database connection failed (check DATABASE_URL)");
    console.error("  - Missing required environment variables");
    console.error("  - Port 5000 already in use");
    
    // Exit with error code but don't crash in production
    if (app.get("env") === "production") {
      console.error("⚠️  Production mode: Exiting with error code 1");
      process.exit(1);
    } else {
      console.error("⚠️  Development mode: Not exiting to allow debugging");
    }
  }
})();
