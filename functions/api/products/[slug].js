export async function onRequest(context) {
  const { slug } = context.params;

  try {
    const productQuery = await context.env.DB.prepare("SELECT * FROM products WHERE slug = ?").bind(slug).first();
    
    if (!productQuery) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    const { results: reviews } = await context.env.DB.prepare("SELECT * FROM reviews WHERE product_id = ? AND status = 'approved'").bind(productQuery.id).all();

    const product = {
      ...productQuery,
      images: JSON.parse(productQuery.images || '[]'),
      isNew: Boolean(productQuery.isNew),
      isLimited: Boolean(productQuery.isLimited),
      isSoldOut: Boolean(productQuery.isSoldOut),
      reviews
    };

    return Response.json(product);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
