import { randomUUID } from "crypto";
import { sql } from "@/lib/db";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      squareOrderId,
      customerEmail,
      customerName,
      totalCents,
      items = [],
    } = body;

    if (!squareOrderId || !customerEmail || !totalCents || !items.length) {
      return Response.json(
        { ok: false, error: "Missing required order data" },
        { status: 400 }
      );
    }

    const orderId = randomUUID();

    await sql.begin(async (tx) => {
      await tx`
        insert into orders (
          id, square_order_id, customer_email, customer_name, total_cents, status
        ) values (
          ${orderId}, ${squareOrderId}, ${customerEmail}, ${customerName ?? null}, ${totalCents}, 'pending'
        )
      `;

      for (const item of items) {
        await tx`
          insert into order_items (
            id, order_id, beat_title, beat_subtitle, license_id, license_name, price_cents, blob_path
          ) values (
            ${randomUUID()},
            ${orderId},
            ${item.beatTitle},
            ${item.beatSubtitle ?? null},
            ${item.licenseId},
            ${item.licenseName},
            ${item.priceCents},
            ${item.blobPath}
          )
        `;
      }
    });

    return Response.json({ ok: true, orderId, squareOrderId });
  } catch (error) {
    console.error(error);
    return Response.json(
      { ok: false, error: error.message || "Failed to create order record" },
      { status: 500 }
    );
  }
}