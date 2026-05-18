export async function onRequestPost(context) {
  const headers = new Headers();
  headers.append("Set-Cookie", `session=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict`);
  return Response.json({ success: true }, { headers });
}
