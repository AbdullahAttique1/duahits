import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const password = () => {
  const p = process.env.ADMIN_PASSWORD ?? "";
  return p.length >= 12 ? p : "";
};
const sign = (value: string) => createHmac("sha256", password()).update(value).digest("hex");
const equal = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function isAdmin() {
  const [expires = "", signature = ""] = ((await cookies()).get("admin")?.value ?? "").split(".");
  return !!password() && Number(expires) > Date.now() && equal(signature, sign(expires));
}

export async function signIn(attempt: string) {
  if (!password() || !equal(sign(attempt), sign(password()))) return false;
  const expires = String(Date.now() + 8 * 3600_000);
  (await cookies()).set("admin", `${expires}.${sign(expires)}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", maxAge: 8 * 3600,
  });
  return true;
}
