export async function onRequestGet(context) {
  try {
    const key = context.params.path.join('/');
    const object = await context.env.MEDIA.get(key);

    if (!object) {
      return new Response("Object Not Found", { status: 404 });
    }

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);

    return new Response(object.body, { headers });
  } catch (err) {
    return new Response(err.message, { status: 500 });
  }
}
