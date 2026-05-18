export async function onRequestPost(context) {
  try {
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));

    const { rewardId } = await context.request.json();

    const rewards = {
      'discount-10': { caps: 100, type: 'percent', value: 10, label: 'REDEEM10' },
      'discount-20': { caps: 250, type: 'percent', value: 20, label: 'REDEEM20' }
    };

    const selectedReward = rewards[rewardId];
    if (!selectedReward) return Response.json({ error: "Invalid reward" }, { status: 400 });

    const user = await context.env.DB.prepare("SELECT caps_balance FROM users WHERE id = ?").bind(session.id).first();
    if (user.caps_balance < selectedReward.caps) {
      return Response.json({ error: "Insufficient Caps" }, { status: 400 });
    }

    const uniqueCode = `${selectedReward.label}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    const statements = [
      // Deduct Caps
      context.env.DB.prepare("UPDATE users SET caps_balance = caps_balance - ? WHERE id = ?")
        .bind(selectedReward.caps, session.id),
      // Create Discount LINKED TO USER
      context.env.DB.prepare("INSERT INTO discounts (user_id, code, type, value, min_purchase) VALUES (?, ?, ?, ?, ?)")
        .bind(session.id, uniqueCode, selectedReward.type, selectedReward.value, 0)
    ];

    await context.env.DB.batch(statements);

    return Response.json({ success: true, code: uniqueCode });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
