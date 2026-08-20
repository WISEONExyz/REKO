import crypto from "node:crypto";

const sessions = new Map();

export function createSession(userId, role = "user") {
  const token = crypto.randomUUID();
  sessions.set(token, { userId, role, createdAt: Date.now() });
  return token;
}

export function requireSession(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const session = sessions.get(token);
  if (!session)
    return res.status(401).json({ error: "Authentication required." });
  req.userId = session.userId;
  req.role = session.role;
  next();
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.role !== role)
      return res.status(403).json({ error: `${role} access required.` });
    next();
  };
}

export function hashPassword(password) {
  if (typeof password !== "string" || password.length < 6)
    throw new Error("Password must be at least 6 characters.");
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, key] = String(stored).split(":");
  if (!salt || !key || typeof password !== "string") return false;
  const hash = crypto.scryptSync(password, salt, 64);
  const storedHash = Buffer.from(key, "hex");
  return (
    storedHash.length === hash.length &&
    crypto.timingSafeEqual(storedHash, hash)
  );
}
