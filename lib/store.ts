"use client";

import { useSyncExternalStore } from "react";

export type Item = { id: number; name: string; price: number; image: string; size: string; qty: number };
type List = "cart" | "wishlist";

const empty: Item[] = [];
const cache: Partial<Record<List, Item[]>> = {};
const listeners = new Set<() => void>();

function read(list: List): Item[] {
  if (!cache[list]) {
    try { cache[list] = JSON.parse(localStorage.getItem(list) ?? "[]"); } catch { cache[list] = empty; }
  }
  return cache[list]!;
}

export function save(list: List, items: Item[]) {
  cache[list] = items;
  try { localStorage.setItem(list, JSON.stringify(items)); } catch {}
  listeners.forEach((l) => l());
}

export function addToCart(item: Item) {
  const items = read("cart");
  const same = (i: Item) => i.id === item.id && i.size === item.size;
  save("cart", items.some(same)
    ? items.map((i) => (same(i) ? { ...i, qty: Math.min(10, i.qty + item.qty) } : i))
    : [...items, item]);
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const useList = (list: List) => useSyncExternalStore(subscribe, () => read(list), () => empty);
