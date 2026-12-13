import { sql } from "@/lib/db";

export async function POST(request) {
  try {
    const body = await request.json();
    const { orderId } = body;

    if (!orderId) {
      return Response.json(
        { ok: false, error: "Missing orderId" },
        { status: 400 }
      );
    }

    await sql`
      update orders
      set status = 'delivered', delivered_at = now()
      where id = ${orderId}
    `;

    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json(
      { ok: false, error: error.message || "Failed to mark delivered" },
      { status: 500 }
    );
  }
}