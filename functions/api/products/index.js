export async function onRequest(context) {
  try {
    const url = new URL(context.request.url);
    const search = url.searchParams.get('q');
    
    let results;
    if (search) {
      // Use FTS5 for efficient searching
      const { results: ftsResults } = await context.env.DB.prepare(`
        SELECT p.* FROM products p
        JOIN products_fts ON p.id = products_fts.id
        WHERE products_fts MATCH ?
        ORDER BY rank
      `).bind(search).all();
      results = ftsResults;
    } else {
      const { results: allResults } = await context.env.DB.prepare("SELECT * FROM products").all();
      results = allResults;
    }
    
    const products = results.map(p => ({
      ...p,
      images: JSON.parse(p.images || '[]'),
      isNew: Boolean(p.isNew),
      isLimited: Boolean(p.isLimited),
      isSoldOut: Boolean(p.isSoldOut)
    }));

    return Response.json(products);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
