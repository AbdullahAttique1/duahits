import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "duafits_admin";
const HOURS = 12;

const secret = () => {
  const value = process.env.ADMIN_PASSWORD;
  return value && value.length >= 8 ? value : null;
};
export const adminReady = () => secret() !== null;

const sign = (text: string, key: string) => createHmac("sha256", key).update(text).digest("hex");
const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export async function isAdmin() {
  const key = secret();
  const value = (await cookies()).get(COOKIE)?.value;
  if (!key || !value) return false;
  const [expires, mac] = value.split(".");
  return Boolean(mac) && same(mac, sign(expires, key)) && Number(expires) > Date.now();
}

/** Call first in every admin action: actions can be posted to from anywhere. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}

export async function signIn(password: string) {
  const key = secret();
  if (!key || !same(sign(password, key), sign(key, key))) return false;
  const expires = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, key)}`, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: HOURS * 3600,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
