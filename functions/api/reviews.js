export async function onRequestPost(context) {
  try {
    const { productId, author, rating, comment } = await context.request.json();

    if (!productId || !author || !rating || !comment) {
      return Response.json({ error: "Missing review fields" }, { status: 400 });
    }

    const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    await context.env.DB.prepare(
      "INSERT INTO reviews (product_id, author, rating, date, comment, status) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(productId, author, rating, date, comment, 'pending').run();

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
