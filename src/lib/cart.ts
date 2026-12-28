"use client";
import type { CoffeeProduct } from "./products";
export type CartLine = { product: CoffeeProduct; quantity: number };
const KEY = "xcl-cart";
export function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]") as CartLine[]; } catch { return []; }
}
export function writeCart(lines: CartLine[]) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(lines));
}
