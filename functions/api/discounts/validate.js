export async function onRequestPost(context) {
  try {
    const { code, cartTotal } = await context.request.json();
    
    const promo = await context.env.DB.prepare("SELECT * FROM discounts WHERE code = ? AND is_active = 1")
      .bind(code.toUpperCase())
      .first();

    if (!promo) {
      return Response.json({ error: "Invalid or expired code" }, { status: 404 });
    }

    if (cartTotal < promo.min_purchase) {
      return Response.json({ error: `Minimum spend of £${promo.min_purchase} required` }, { status: 400 });
    }

    return Response.json({ 
      success: true, 
      discount: {
        code: promo.code,
        type: promo.type,
        value: promo.value
      }
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
