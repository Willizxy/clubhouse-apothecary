export async function onRequestPost(context) {
  try {
    // Auth Check
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const formData = await context.request.formData();
    const file = formData.get('file');

    if (!file) {
      return Response.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Basic type validation
    if (!file.type.startsWith('image/')) {
      return Response.json({ error: "Only images allowed" }, { status: 400 });
    }

    // Generate unique key
    const fileName = `${crypto.randomUUID()}-${file.name.replace(/\s+/g, '-')}`;
    const key = `ugc/${fileName}`;

    // Upload to R2
    await context.env.MEDIA.put(key, file.stream(), {
      httpMetadata: { contentType: file.type }
    });

    // In a real production R2 setup, you would have a public URL for your bucket
    // For this simulation, we return the key. In production, this would be: 
    // https://media.clubhouse-apothecary.com/${key}
    const publicUrl = `/api/media/${key}`;

    return Response.json({ 
      success: true, 
      url: publicUrl,
      key: key
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
