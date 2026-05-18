export async function onRequestGet(context) {
  const { slug } = context.params;

  try {
    const post = await context.env.DB.prepare("SELECT * FROM posts WHERE slug = ?").bind(slug).first();
    
    if (!post) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    return Response.json(post);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
