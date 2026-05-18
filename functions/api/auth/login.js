import { checkRateLimit } from '../../utils/rateLimit';

async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost(context) {
  try {
    const { email, password } = await context.request.json();
    
    // Rate Limit by Email
    const limit = await checkRateLimit(context.env.DB, `login-${email}`, 5, 15);
    if (!limit.ok) {
      return Response.json({ error: `Too many attempts. Try again in ${limit.retryAfter} minutes.` }, { status: 429 });
    }

    const hashedPassword = await hashPassword(password);

    const user = await context.env.DB.prepare("SELECT id, email, role FROM users WHERE email = ? AND password_hash = ?")
      .bind(email, hashedPassword)
      .first();

    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const sessionData = JSON.stringify({ id: user.id, email: user.email, role: user.role });
    const token = btoa(sessionData);

    const headers = new Headers();
    headers.append("Set-Cookie", `session=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict`);

    return Response.json({ user }, { headers });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
