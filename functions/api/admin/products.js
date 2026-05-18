export async function onRequestGet(context) {
  try {
    // Auth Check
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { results } = await context.env.DB.prepare("SELECT * FROM products").all();
    
    // Format booleans
    const formatted = results.map(p => ({
      ...p,
      isNew: Boolean(p.isNew),
      isLimited: Boolean(p.isLimited),
      isSoldOut: Boolean(p.isSoldOut)
    }));

    return Response.json(formatted);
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

    const { id, updates } = await context.request.json();
    
    if (Object.prototype.hasOwnProperty.call(updates, 'isSoldOut')) {
      await context.env.DB.prepare("UPDATE products SET isSoldOut = ? WHERE id = ?")
        .bind(updates.isSoldOut ? 1 : 0, id)
        .run();
    }
    
    if (Object.prototype.hasOwnProperty.call(updates, 'stock_quantity')) {
      await context.env.DB.prepare("UPDATE products SET stock_quantity = ? WHERE id = ?")
        .bind(updates.stock_quantity, id)
        .run();
    }

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
