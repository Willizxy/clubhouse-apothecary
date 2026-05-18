export async function onRequestGet(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));

    const { results } = await context.env.DB.prepare(
      "SELECT * FROM orders WHERE customer_email = ? ORDER BY created_at DESC"
    ).bind(session.email).all();

    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
