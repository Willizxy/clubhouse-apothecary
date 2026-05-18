export async function onRequestPost(context) {
  try {
    // In production, this would be restricted to a secret key or internal Cloudflare IP
    const url = new URL(context.request.url);
    const cronKey = url.searchParams.get('key');
    if (cronKey !== 'clubhouse-heartbeat-secret') {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Find all active subscriptions where next_billing_date is today or earlier
    const now = new Date().toISOString();
    const { results: dueSubs } = await context.env.DB.prepare(`
      SELECT subscriptions.*, users.email, users.customer_name, products.name, products.price 
      FROM subscriptions 
      JOIN users ON subscriptions.user_id = users.id 
      JOIN products ON subscriptions.product_id = products.id 
      WHERE subscriptions.status = 'active' AND subscriptions.next_billing_date <= ?
    `).bind(now).all();

    if (dueSubs.length === 0) {
      return Response.json({ message: "No subscriptions due for processing." });
    }

    const logs = [];

    for (const sub of dueSubs) {
      const orderId = `RECURRING-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      const nextBilling = new Date();
      nextBilling.setDate(nextBilling.getDate() + sub.frequency_days);

      const statements = [
        // Create Order
        context.env.DB.prepare(
          "INSERT INTO orders (id, customer_name, customer_email, shipping_address, total_amount, status) VALUES (?, ?, ?, ?, ?, ?)"
        ).bind(orderId, sub.customer_name || 'Member', sub.email, 'On File', Math.round(sub.price * 0.85), 'pending'),
        
        // Create Order Item
        context.env.DB.prepare(
          "INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)"
        ).bind(orderId, sub.product_id, 1, Math.round(sub.price * 0.85)),

        // Update Subscription Billing Date
        context.env.DB.prepare("UPDATE subscriptions SET next_billing_date = ? WHERE id = ?")
          .bind(nextBilling.toISOString(), sub.id)
      ];

      await context.env.DB.batch(statements);
      logs.push(`Processed sub ${sub.id} for ${sub.email}. Order: ${orderId}`);
    }

    return Response.json({ success: true, processed: dueSubs.length, logs });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
