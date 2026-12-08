import crypto from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import { db, userProgressTable } from "@workspace/db";
import { eq } from "drizzle-orm";

/** Constant-time password comparison against ADMIN_PASSWORD. */
export function checkAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Looks up whether a Clerk-authenticated user has been granted admin access. */
export async function getIsAdminForUser(userId: string): Promise<boolean> {
  const rows = await db
    .select({ isAdmin: userProgressTable.isAdmin })
    .from(userProgressTable)
    .where(eq(userProgressTable.userId, userId))
    .limit(1);
  return rows[0]?.isAdmin ?? false;
}

/** Grants or revokes admin access for one Clerk-authenticated account. */
export async function setIsAdminForUser(userId: string, isAdmin: boolean): Promise<void> {
  const existing = await db.select({ id: userProgressTable.id }).from(userProgressTable).where(eq(userProgressTable.userId, userId)).limit(1);
  if (existing.length > 0) {
    await db.update(userProgressTable).set({ isAdmin }).where(eq(userProgressTable.userId, userId));
  } else {
    await db.insert(userProgressTable).values({ userId, isAdmin });
  }
}

/** Admin access is always bound to the currently authenticated Clerk user. */
export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const userId = getAuth(req)?.userId;
  if (!userId) return res.status(401).json({ error: "يلزم تسجيل الدخول بحساب المسؤول" });

  try {
    if (!(await getIsAdminForUser(userId))) {
      return res.status(403).json({ error: "هذا الحساب لا يملك صلاحية المسؤول" });
    }
    req.userId = userId;
    return next();
  } catch (error) {
    req.log?.error?.({ error }, "Admin authorization lookup failed");
    return res.status(500).json({ error: "تعذر التحقق من صلاحيات المسؤول" });
  }
}
