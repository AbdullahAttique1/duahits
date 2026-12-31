"use client";

import { useMemo, useSyncExternalStore } from "react";

// Bag and wishlist live in this browser only.
export type BagItem = { slug: string; name: string; image: string; price: number; size: string; qty: number };
export type Wish = { slug: string; name: string; image: string; price: number };

const EVENT = "duafits-store";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const memory: Record<string, string> = {}; // used when storage is blocked

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return memory[key] ?? "[]";
  }
}

function write(key: string, value: unknown) {
  const text = JSON.stringify(value);
  memory[key] = text;
  try {
    localStorage.setItem(key, text);
  } catch { /* kept in memory */ }
  window.dispatchEvent(new Event(EVENT));
}

function parse<T>(text: string): T[] {
  try {
    const value: unknown = JSON.parse(text);
    return Array.isArray(value) ? (value as T[]) : [];
  } catch {
    return [];
  }
}

function useList<T>(key: string): T[] {
  const text = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  return useMemo(() => parse<T>(text), [text]);
}

export const useBag = () => useList<BagItem>("duafits-bag");
export const useWishlist = () => useList<Wish>("duafits-wish");

export function addToBag(item: BagItem) {
  const bag = parse<BagItem>(read("duafits-bag"));
  const same = bag.find((b) => b.slug === item.slug && b.size === item.size);
  if (same) same.qty = Math.min(10, same.qty + item.qty);
  else bag.push(item);
  write("duafits-bag", bag);
}

export function setQty(index: number, qty: number) {
  const bag = parse<BagItem>(read("duafits-bag"));
  if (qty < 1) bag.splice(index, 1);
  else if (bag[index]) bag[index].qty = Math.min(10, qty);
  write("duafits-bag", bag);
}

export const clearBag = () => write("duafits-bag", []);

export function toggleWish(item: Wish) {
  const list = parse<Wish>(read("duafits-wish"));
  const next = list.filter((w) => w.slug !== item.slug);
  write("duafits-wish", next.length === list.length ? [...list, item] : next);
}
