export async function onRequestDelete(context) {
  try {
    // Admin Auth Check
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { key } = await context.request.json();
    if (!key) return Response.json({ error: "Key required" }, { status: 400 });

    // Key should not start with / as R2 keys are relative to bucket root
    const normalizedKey = key.startsWith('/') ? key.substring(1) : key;
    // If it starts with api/media/ remove that too
    const finalKey = normalizedKey.replace('api/media/', '');

    await context.env.MEDIA.delete(finalKey);

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
