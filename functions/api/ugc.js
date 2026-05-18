export async function onRequestPost(context) {
  try {
    // Auth Check
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Please login to submit photos" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));

    const { imageUrl, caption } = await context.request.json();
    const handle = session.email.split('@')[0];

    await context.env.DB.prepare(
      "INSERT INTO gallery (user_id, user_handle, image_url, caption) VALUES (?, ?, ?, ?)"
    ).bind(session.id, handle, imageUrl, caption).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestGet(context) {
  try {
    // Return only approved gallery items
    const { results } = await context.env.DB.prepare("SELECT * FROM gallery WHERE status = 'approved' ORDER BY created_at DESC").all();
    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
