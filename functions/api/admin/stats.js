export async function onRequestGet(context) {
  try {
    // Auth Check
    const cookieHeader = context.request.headers.get("Cookie");
    if (!cookieHeader || !cookieHeader.includes("session=")) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const token = cookieHeader.split(";").find(c => c.trim().startsWith("session=")).split("=")[1];
    const session = JSON.parse(atob(token));
    if (session.role !== 'admin') return Response.json({ error: "Forbidden" }, { status: 403 });

    // 1. Total Revenue
    const revenueQuery = await context.env.DB.prepare("SELECT SUM(total_amount) as total FROM orders").first();
    
    // 2. Total Orders
    const ordersCountQuery = await context.env.DB.prepare("SELECT COUNT(*) as count FROM orders").first();

    // 3. Top Selling Products
    const topSellersQuery = await context.env.DB.prepare(`
      SELECT products.name, SUM(order_items.quantity) as sold 
      FROM order_items 
      JOIN products ON order_items.product_id = products.id 
      GROUP BY product_id 
      ORDER BY sold DESC 
      LIMIT 5
    `).all();

    // 4. Low Stock Alerts
    const lowStockQuery = await context.env.DB.prepare("SELECT name, stock_quantity FROM products WHERE stock_quantity < 10 ORDER BY stock_quantity ASC").all();

    // 5. Total Successful Referrals
    const referralCountQuery = await context.env.DB.prepare("SELECT COUNT(*) as count FROM referrals WHERE status = 'completed'").first();

    return Response.json({
      revenue: revenueQuery.total || 0,
      orderCount: ordersCountQuery.count || 0,
      topSellers: topSellersQuery.results,
      lowStock: lowStockQuery.results,
      referrals: referralCountQuery.count || 0
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
