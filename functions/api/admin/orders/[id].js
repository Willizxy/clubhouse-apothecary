export async function onRequestGet(context) {
  try {
    // Auth Check
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { id } = context.params;

    // Fetch Order
    const order = await context.env.DB.prepare("SELECT * FROM orders WHERE id = ?").bind(id).first();
    if (!order) return Response.json({ error: "Order not found" }, { status: 404 });

    // Fetch Items
    const { results: items } = await context.env.DB.prepare(`
      SELECT order_items.*, products.name, products.image 
      FROM order_items 
      JOIN products ON order_items.product_id = products.id 
      WHERE order_id = ?
    `).bind(id).all();

    return Response.json({ ...order, items });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
