async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost(context) {
  try {
    const { token, newPassword } = await context.request.json();

    const user = await context.env.DB.prepare(
      "SELECT id, reset_token_expiry FROM users WHERE reset_token = ?"
    ).bind(token).first();

    if (!user) {
      return Response.json({ error: "Invalid or expired token" }, { status: 400 });
    }

    const now = new Date().toISOString();
    if (user.reset_token_expiry < now) {
      return Response.json({ error: "Token has expired" }, { status: 400 });
    }

    const hashedPassword = await hashPassword(newPassword);

    await context.env.DB.prepare(
      "UPDATE users SET password_hash = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?"
    ).bind(hashedPassword, user.id).run();

    return Response.json({ success: true, message: "Password updated successfully" });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
