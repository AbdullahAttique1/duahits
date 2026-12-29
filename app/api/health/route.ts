import { connection } from "next/server";
import { getSql } from "@/lib/db";

/** GET /api/health: confirms the app can reach the Neon database. */
export async function GET() {
  await connection(); // check at request time, not at build
  try {
    await getSql()`SELECT 1`;
    return Response.json({ database: "connected" });
  } catch (error) {
    console.error(error);
    return Response.json({ database: "unavailable" }, { status: 503 });
  }
}
