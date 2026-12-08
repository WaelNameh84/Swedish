import { Router } from "express";
import { getAuth } from "@clerk/express";
import {
  checkAdminPassword,
  getIsAdminForUser,
  setIsAdminForUser,
} from "../middlewares/adminAuth";

const router = Router();

// POST /admin/auth/login — grants admin rights to the currently signed-in account.
router.post("/admin/auth/login", async (req, res) => {
  const userId = getAuth(req)?.userId;
  if (!userId) {
    return res.status(401).json({ error: "يلزم تسجيل الدخول بحسابك أولاً قبل إدخال كلمة مرور المسؤول" });
  }
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(503).json({ error: "لم يتم ضبط كلمة مرور المسؤول في هذه البيئة" });
  }
  const { password } = req.body as { password?: string };
  if (typeof password !== "string" || !checkAdminPassword(password)) {
    return res.status(401).json({ error: "كلمة المرور غير صحيحة" });
  }

  try {
    await setIsAdminForUser(userId, true);
    return res.json({ ok: true });
  } catch (error) {
    req.log.error({ error }, "Failed to grant admin access");
    return res.status(500).json({ error: "تعذر تفعيل صلاحية المسؤول" });
  }
});

// POST /admin/auth/logout — revoke admin rights from this account.
router.post("/admin/auth/logout", async (req, res) => {
  const userId = getAuth(req)?.userId;
  if (!userId) return res.status(401).json({ error: "يلزم تسجيل الدخول أولاً" });
  try {
    await setIsAdminForUser(userId, false);
    return res.json({ ok: true });
  } catch (error) {
    req.log.error({ error }, "Failed to revoke admin access");
    return res.status(500).json({ error: "تعذر تسجيل خروج المسؤول" });
  }
});

// GET /admin/auth/session — checks the current Clerk user's persisted admin grant.
router.get("/admin/auth/session", async (req, res) => {
  const userId = getAuth(req)?.userId;
  if (!userId) return res.json({ authenticated: false });
  try {
    return res.json({ authenticated: await getIsAdminForUser(userId) });
  } catch (error) {
    req.log.error({ error }, "Failed to read admin session");
    return res.status(500).json({ authenticated: false });
  }
});

export default router;
