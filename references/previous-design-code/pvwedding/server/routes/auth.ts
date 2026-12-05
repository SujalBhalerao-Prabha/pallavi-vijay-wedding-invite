import { Router } from "express";
import { CONFIG } from "../config.js";
import { loginSchema } from "../lib/schemas.js";
import { signAdminToken, verifyPassword } from "../lib/security.js";
import { recordAudit } from "../lib/store.js";

export const authRouter = Router();

/** POST /api/auth/login — Authenticate admin or gate check-in staff. */
authRouter.post("/auth/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: "Invalid login credentials format." });
  }

  const { email, password, role } = parsed.data;

  // Gate Check-in Staff PIN login
  if (role === "checkin_staff" && password === CONFIG.auth.staffPinCode) {
    const token = signAdminToken(email || "gate-staff@pallavivijay2027.com", "checkin_staff", 12 * 3600);
    recordAudit(email || "Gate Staff", "checkin_staff", "LOGIN_SUCCESS");
    return res.json({
      ok: true,
      token,
      user: {
        email: email || "gate-staff@pallavivijay2027.com",
        role: "checkin_staff"
      }
    });
  }

  // Super Admin / Family Admin password verification
  if (!verifyPassword(password)) {
    recordAudit(email || "unknown", "anonymous", "LOGIN_FAILED");
    return res.status(401).json({ ok: false, message: "Invalid password." });
  }

  const assignedRole = role ?? "super_admin";
  const subject = email || CONFIG.auth.adminEmail;
  const token = signAdminToken(subject, assignedRole, 12 * 3600);

  recordAudit(subject, assignedRole, "LOGIN_SUCCESS");

  return res.json({
    ok: true,
    token,
    user: {
      email: subject,
      role: assignedRole
    }
  });
});
