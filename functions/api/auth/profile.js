export async function onRequestPut(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));

    const { avatar_url, preferences } = await context.request.json();

    await context.env.DB.prepare(
      "UPDATE users SET avatar_url = ?, preferences = ? WHERE id = ?"
    ).bind(avatar_url, JSON.stringify(preferences), session.id).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
