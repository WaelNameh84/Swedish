import type { NextFunction, Request, Response } from "express";

// This deployment intentionally runs as a single shared learning profile.
// No account provider or external identity service is required.
export const SINGLE_USER_ID = "swedish-public-profile";

declare global {
  namespace Express {
    interface Request { userId?: string; }
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  req.userId = SINGLE_USER_ID;
  return next();
}
