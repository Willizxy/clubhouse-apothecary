export async function onRequestPost(context) {
  try {
    const { email } = await context.request.json();

    const user = await context.env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();

    if (!user) {
      // Security best practice: don't reveal if user exists, but for prototype we can be helpful or silent.
      // We'll return success anyway to prevent user enumeration.
      return Response.json({ success: true, message: "If an account exists, a reset link has been sent." });
    }

    const token = Math.random().toString(36).substr(2, 10).toUpperCase();
    const expiry = new Date();
    expiry.setHours(expiry.getHours() + 1); // 1 hour expiry

    await context.env.DB.prepare(
      "UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?"
    ).bind(token, expiry.toISOString(), user.id).run();

    // In production, send email via Resend here.
    // For now, we'll return it in the response for simulation.
    return Response.json({ 
      success: true, 
      message: "Reset token generated.",
      debug_token: token 
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
