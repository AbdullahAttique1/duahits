import { connection } from "next/server";
import { getSql } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  await connection();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || !process.env.DATABASE_URL) return new Response(null, { status: 404 });
  const [row] = await getSql()`SELECT mime, data FROM images WHERE id = ${id}`;
  if (!row) return new Response(null, { status: 404 });
  return new Response(Buffer.from(row.data, "base64"), {
    headers: {
      "Content-Type": row.mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
