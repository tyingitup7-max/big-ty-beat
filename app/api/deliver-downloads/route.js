import { getBlobByPath } from "@/lib/blob";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path");
    const order = searchParams.get("order");

    if (!path || !order) {
      return Response.json(
        { ok: false, error: "Missing path or order" },
        { status: 400 }
      );
    }

    const blob = await getBlobByPath(path);

    if (!blob) {
      return Response.json(
        { ok: false, error: "File not found" },
        { status: 404 }
      );
    }

    return Response.redirect(blob.url, 302);
  } catch (error) {
    return Response.json(
      { ok: false, error: error.message || "Delivery failed" },
      { status: 500 }
    );
  }
}
    return Response.redirect(downloadUrl, 302);
  } catch (error) {
    console.error('Error in deliver-downloads API:', error);

    return new Response(JSON.stringify({ error: 'Failed to process download request' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}