export async function onRequestGet(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { results } = await context.env.DB.prepare("SELECT * FROM discounts ORDER BY created_at DESC").all();
    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { code, type, value, min_purchase } = await context.request.json();
    await context.env.DB.prepare(
      "INSERT INTO discounts (code, type, value, min_purchase) VALUES (?, ?, ?, ?)"
    ).bind(code.toUpperCase(), type, value, min_purchase).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
