export async function checkRateLimit(db, key, limit = 5, windowMinutes = 15) {
  const now = new Date();
  const windowAgo = new Date(now.getTime() - windowMinutes * 60000).toISOString();

  // Clean up old entries occasionally (or just check against last_attempt)
  const record = await db.prepare("SELECT * FROM rate_limits WHERE key = ?").bind(key).first();

  if (!record) {
    await db.prepare("INSERT INTO rate_limits (key, attempts) VALUES (?, 1)").bind(key).run();
    return { ok: true };
  }

  // If last attempt was outside window, reset
  if (record.last_attempt < windowAgo) {
    await db.prepare("UPDATE rate_limits SET attempts = 1, last_attempt = CURRENT_TIMESTAMP WHERE key = ?").bind(key).run();
    return { ok: true };
  }

  if (record.attempts >= limit) {
    return { ok: false, retryAfter: windowMinutes };
  }

  await db.prepare("UPDATE rate_limits SET attempts = attempts + 1, last_attempt = CURRENT_TIMESTAMP WHERE key = ?").bind(key).run();
  return { ok: true };
}
