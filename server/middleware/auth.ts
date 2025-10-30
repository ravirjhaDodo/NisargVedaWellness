import type { Request, Response, NextFunction } from "express";

// SECURITY: No hardcoded fallback - must be set in environment
const ADMIN_API_KEY = process.env.ADMIN_API_KEY;

if (!ADMIN_API_KEY) {
  console.error("💥 CRITICAL: ADMIN_API_KEY environment variable is not set!");
  console.error("   Admin routes will be disabled until this is configured.");
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  // If admin key not configured, deny all admin access
  if (!ADMIN_API_KEY) {
    return res.status(503).json({ 
      error: "Admin functionality unavailable",
      details: "ADMIN_API_KEY not configured" 
    });
  }

  const apiKey = req.headers["x-admin-key"];

  if (apiKey !== ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized - Admin access required" });
  }

  next();
}
