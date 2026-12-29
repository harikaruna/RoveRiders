import crypto from "crypto";
import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.cookies?.accessToken;
  if (!token) {
    return res.status(401).json("Unauthorized");
  }
  if (!process.env.JWT_SECRET) {
    return res.status(500).json("Server configuration error");
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decoded.id;
    req.role = decoded.role;
    next();
  } catch (err) {
    return res.status(403).json("Invalid Token");
  }
};

export const requireAdmin = (req, res, next) =>
  req.role === "admin" ? next() : res.status(403).json("Forbidden");

export const requireUser = (req, res, next) =>
  req.role === "user" ? next() : res.status(403).json("Forbidden");

/**
 * Allows hub/admin registration either via an authenticated admin session
 * or an explicit bootstrap secret header when ADMIN_REGISTER_SECRET is configured.
 */
export const authorizeAdminRegister = (req, res, next) => {
  const setupSecret = process.env.ADMIN_REGISTER_SECRET;
  const providedSecret = req.headers["x-admin-register-secret"];
  if (
    typeof setupSecret === "string" &&
    setupSecret.length > 0 &&
    typeof providedSecret === "string" &&
    providedSecret.length === setupSecret.length &&
    crypto.timingSafeEqual(Buffer.from(providedSecret), Buffer.from(setupSecret))
  ) {
    return next();
  }
  return verifyToken(req, res, () => requireAdmin(req, res, next));
};
