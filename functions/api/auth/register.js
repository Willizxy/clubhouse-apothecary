async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost(context) {
  try {
    const { email, password } = await context.request.json();

    if (!email || !password) {
      return Response.json({ error: "Email and password required" }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);
    const referralCode = `CH-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    try {
      await context.env.DB.prepare(
        "INSERT INTO users (email, password_hash, referral_code) VALUES (?, ?, ?)"
      ).bind(email, hashedPassword, referralCode).run();
      
      return Response.json({ success: true });
    } catch (err) {
      if (err.message.includes("UNIQUE")) {
        return Response.json({ error: "Email already exists" }, { status: 400 });
      }
      throw err;
    }
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
