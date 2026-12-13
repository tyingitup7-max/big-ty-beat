import { fulfillOrder } from "@/lib/delivery";
import { sql } from "@/lib/db";

export async function POST(request) {
  try {
    const payload = await request.json();

    // Square webhook event structure
    const eventType = payload?.type;
    const payment = payload?.data?.object?.payment;

    if (eventType !== "payment.updated") {
      return new Response("ignored", { status: 200 });
    }

    if (!payment || payment.status !== "COMPLETED") {
      return new Response("not completed", { status: 200 });
    }

    // Look up order by square_order_id
    const [order] = await sql`
      select * from orders where square_order_id = ${payment.order_id}
    `;

    if (!order) {
      console.error("Order not found for payment:", payment.order_id);
      return new Response("order not found", { status: 200 });
    }

    if (order.status === "delivered") {
      return new Response("already delivered", { status: 200 });
    }

    // Get order items
    const items = await sql`
      select * from order_items where order_id = ${order.id}
    `;

    const purchasedItems = items.map((item) => ({
      beatTitle: item.beat_title,
      licenseId: item.license_id,
      licenseName: item.license_name,
      blobPath: item.blob_path,
    }));

    await fulfillOrder({
      customerEmail: order.customer_email,
      customerName: order.customer_name,
      orderNumber: order.square_order_id,
      purchasedItems,
    });

    // Mark as delivered
    await sql`
      update orders set status = 'delivered', delivered_at = now() where id = ${order.id}
    `;

    return new Response("fulfilled", { status: 200 });
  } catch (error) {
    console.error("Webhook fulfillment error:", error);
    return new Response("error", { status: 500 });
  }
}
