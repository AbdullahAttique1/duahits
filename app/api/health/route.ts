import { connection } from "next/server";
import { ensureSchema } from "@/lib/db";

/** GET /api/health: shows what is set up and what is missing. */
export async function GET() {
  await connection();
  const status = {
    databaseUrlSet: !!process.env.DATABASE_URL,
    database: "unavailable",
    adminPasswordSet: (process.env.ADMIN_PASSWORD?.length ?? 0) >= 12,
  };
  try {
    await ensureSchema();
    status.database = "connected";
  } catch (error) {
    console.error(error);
  }
  return Response.json(status, { status: status.database === "connected" ? 200 : 503 });
}
