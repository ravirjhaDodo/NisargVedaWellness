import type { Request, Response, NextFunction } from "express";

const ADMIN_API_KEY = process.env.ADMIN_API_KEY || "nisargveda-admin-2025";

export function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const apiKey = req.headers["x-admin-key"];

  if (apiKey !== ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized - Admin access required" });
  }

  next();
}
