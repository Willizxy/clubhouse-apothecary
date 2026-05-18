export async function onRequestGet(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const url = new URL(context.request.url);
    const search = url.searchParams.get('q');
    
    let query = "SELECT * FROM orders";
    const params = [];

    if (search) {
      query += " WHERE id LIKE ? OR customer_name LIKE ? OR customer_email LIKE ?";
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    query += " ORDER BY created_at DESC";

    const { results } = await context.env.DB.prepare(query).bind(...params).all();
    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPut(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { id, tracking_number } = await context.request.json();

    await context.env.DB.prepare(
      "UPDATE orders SET status = 'shipped', tracking_number = ?, shipped_at = CURRENT_TIMESTAMP WHERE id = ?"
    ).bind(tracking_number, id).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
