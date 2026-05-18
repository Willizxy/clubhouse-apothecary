export async function onRequestGet(context) {
  try {
    const url = new URL(context.request.url);
    const search = url.searchParams.get('q');

    let results;
    if (search) {
      const { results: ftsResults } = await context.env.DB.prepare(`
        SELECT p.* FROM posts p
        JOIN posts_fts ON p.id = posts_fts.id
        WHERE posts_fts MATCH ?
        ORDER BY rank
      `).bind(search).all();
      results = ftsResults;
    } else {
      const { results: allResults } = await context.env.DB.prepare("SELECT * FROM posts ORDER BY id DESC").all();
      results = allResults;
    }

    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
