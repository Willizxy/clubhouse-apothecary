export async function onRequestGet(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { results } = await context.env.DB.prepare("SELECT * FROM posts ORDER BY id DESC").all();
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

    const { title, slug, category, excerpt, image, content } = await context.request.json();
    const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    await context.env.DB.prepare(
      "INSERT INTO posts (slug, title, date, category, excerpt, image, content) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).bind(slug, title, date, category, excerpt, image, content).run();

    return Response.json({ success: true });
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
    
    // Dynamically build update statement or just update all fields
    await context.env.DB.prepare(
      "UPDATE posts SET title = ?, slug = ?, category = ?, excerpt = ?, image = ?, content = ? WHERE id = ?"
    ).bind(updates.title, updates.slug, updates.category, updates.excerpt, updates.image, updates.content, id).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestDelete(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    const { id } = await context.request.json();
    await context.env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
