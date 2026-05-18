export async function onRequestGet(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) {
      return Response.json({ user: null }, { status: 200 });
    }

    const sessionCookie = cookieHeader.split(";").find(c => c.trim().startsWith("session="));
    const token = sessionCookie.split("=")[1];
    
    if (!token) {
      return Response.json({ user: null }, { status: 200 });
    }

    const sessionData = JSON.parse(atob(token));
    
    // Fetch fresh data from DB
    const user = await context.env.DB.prepare("SELECT id, email, role, avatar_url, preferences, caps_balance, referral_code FROM users WHERE id = ?")
      .bind(sessionData.id)
      .first();

    if (!user) return Response.json({ user: null });

    return Response.json({ 
      user: {
        ...user,
        preferences: JSON.parse(user.preferences || '{}')
      } 
    });
  } catch (err) {
    return Response.json({ user: null }, { status: 200 });
  }
}
