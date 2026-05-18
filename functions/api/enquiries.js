export async function onRequestPost(context) {
  try {
    const { type, name, email, subject, message } = await context.request.json();

    if (!type || !name || !email || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    await context.env.DB.prepare(
      "INSERT INTO leads (type, name, email, subject, message) VALUES (?, ?, ?, ?, ?)"
    ).bind(type, name, email, subject || '', message).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
