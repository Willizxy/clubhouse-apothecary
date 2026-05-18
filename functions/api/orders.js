export async function onRequestPost(context) {
  try {
    const { customer, items, total, discountCode, referralCode } = await context.request.json();

    if (!customer || !items || items.length === 0) {
      return Response.json({ error: "Missing order details" }, { status: 400 });
    }

    // 1. Stock Validation (Guardrail)
    const itemIds = items.map(i => i.id);
    const placeholders = itemIds.map(() => '?').join(',');
    const currentStock = await context.env.DB.prepare(
      `SELECT id, name, stock_quantity FROM products WHERE id IN (${placeholders})`
    ).bind(...itemIds).all();

    for (const item of items) {
      const stockInfo = currentStock.results.find(s => s.id === item.id);
      if (!stockInfo || stockInfo.stock_quantity < item.quantity) {
        return Response.json({ 
          error: `Insufficient stock for ${stockInfo?.name || 'an item'}. Available: ${stockInfo?.stock_quantity || 0}` 
        }, { status: 400 });
      }
    }

    // Auth check for points/subscriptions
    let userId = null;
    const cookieHeader = context.request.headers.get("Cookie");
    if (cookieHeader && cookieHeader.includes("session=")) {
      const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
      const session = JSON.parse(atob(token));
      userId = session.id;
    }

    const orderId = `CH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const statements = [];

    // 2. Insert Order
    statements.push(
      context.env.DB.prepare(
        "INSERT INTO orders (id, customer_name, customer_email, shipping_address, total_amount) VALUES (?, ?, ?, ?, ?)"
      ).bind(
        orderId,
        customer.name,
        customer.email,
        `${customer.address}, ${customer.city}, ${customer.zip}`,
        total
      )
    );

    // 3. Award Caps (Loyalty Points)
    if (userId) {
      const capsEarned = Math.floor(total);
      statements.push(
        context.env.DB.prepare("UPDATE users SET caps_balance = caps_balance + ? WHERE id = ?")
          .bind(capsEarned, userId)
      );
    }

    // 4. Handle Referrals
    if (referralCode) {
      const referrer = await context.env.DB.prepare("SELECT id FROM users WHERE referral_code = ?").bind(referralCode).first();
      if (referrer && referrer.id !== userId) {
        statements.push(
          context.env.DB.prepare(
            "INSERT INTO referrals (referrer_id, referred_user_id, referral_code, order_id, status) VALUES (?, ?, ?, ?, ?)"
          ).bind(referrer.id, userId, referralCode, orderId, 'completed')
        );
        statements.push(
          context.env.DB.prepare("UPDATE users SET caps_balance = caps_balance + 50 WHERE id = ?").bind(referrer.id)
        );
      }
    }

    // 5. Handle Items, Inventory, and Subscriptions
    for (const item of items) {
      statements.push(
        context.env.DB.prepare(
          "INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)"
        ).bind(orderId, item.id, item.quantity, item.price)
      );

      statements.push(
        context.env.DB.prepare("UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?")
          .bind(item.quantity, item.id)
      );

      statements.push(
        context.env.DB.prepare("UPDATE products SET isSoldOut = 1 WHERE id = ? AND stock_quantity <= 0")
          .bind(item.id)
      );

      if (item.purchaseType === 'subscription' && userId) {
        const subId = `SUB-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const nextBilling = new Date();
        nextBilling.setDate(nextBilling.getDate() + item.frequency);
        statements.push(
          context.env.DB.prepare(
            "INSERT INTO subscriptions (id, user_id, product_id, frequency_days, next_billing_date) VALUES (?, ?, ?, ?, ?)"
          ).bind(subId, userId, item.id, item.frequency, nextBilling.toISOString())
        );
      }
    }

    await context.env.DB.batch(statements);

    return Response.json({ success: true, orderId });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
