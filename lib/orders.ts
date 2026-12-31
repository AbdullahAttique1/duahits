import { getSql } from "./db";

export const statuses = ["new", "confirmed", "shipped", "delivered", "cancelled"];

export type Order = {
  id: number; code: string; customer_name: string; phone: string; address: string; city: string;
  payment_method: string; txn_id: string; total_pkr: number; status: string; paid: boolean; created_at: string;
  items: { name: string; size: string; price_pkr: number; qty: number }[];
};

/** Latest orders with their items, or one order by its code. */
export async function getOrders(code: string | null = null): Promise<Order[]> {
  const rows = await getSql()`
    SELECT o.*, COALESCE(json_agg(json_build_object(
             'name', i.name, 'size', i.size, 'price_pkr', i.price_pkr, 'qty', i.qty) ORDER BY i.id)
           FILTER (WHERE i.id IS NOT NULL), '[]') AS items
    FROM orders o LEFT JOIN order_items i ON i.order_id = o.id
    WHERE ${code}::text IS NULL OR o.code = ${code}::text
    GROUP BY o.id
    ORDER BY o.created_at DESC
    LIMIT 100`;
  return rows as Order[];
}
