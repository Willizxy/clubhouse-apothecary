export async function onRequestGet(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));

    const { results } = await context.env.DB.prepare(`
      SELECT subscriptions.*, products.name, products.image, products.price 
      FROM subscriptions 
      JOIN products ON subscriptions.product_id = products.id 
      WHERE user_id = ? 
      ORDER BY created_at DESC
    `).bind(session.id).all();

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

    const { id, status } = await context.request.json();

    await context.env.DB.prepare(
      "UPDATE subscriptions SET status = ? WHERE id = ? AND user_id = ?"
    ).bind(status, id, session.id).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
