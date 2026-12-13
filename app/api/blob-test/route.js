import { put } from "@vercel/blob";

export async function GET() {
  const blob = await put(
    "test/test-file.txt",
    new Blob(["BIG TY BEATS TEST"]),
    { access: "public" }
  );

  return Response.json({
    ok: true,
    url: blob.url,
  });
}