/**
 * Creates a lightweight fixed-window rate limiter middleware keyed by client IP and route.
 */
export const createRateLimiter = ({
  windowMs = 15 * 60 * 1000,
  max = 20,
  message = "Too many requests, please try again later.",
} = {}) => {
  const hits = new Map();

  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (entry.resetAt <= now) {
        hits.delete(key);
      }
    }
  }, windowMs);
  if (typeof cleanupTimer.unref === "function") {
    cleanupTimer.unref();
  }

  return (req, res, next) => {
    const now = Date.now();
    const key = `${req.ip || "unknown"}:${req.baseUrl || ""}${req.path || ""}`;
    const current = hits.get(key);

    if (!current || current.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (current.count >= max) {
      return res.status(429).json(message);
    }

    current.count += 1;
    return next();
  };
};
