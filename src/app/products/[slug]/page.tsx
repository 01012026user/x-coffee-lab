"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/lib/products";
import { currency } from "@/lib/money";
import type { CartLine } from "@/lib/cart";
export default function ProductDetail(){
 const params=useParams<{slug:string}>();const product=products.find(p=>p.slug===params.slug);const [qty,setQty]=useState(1);
 if(!product)return <main className="page-shell"><h1 className="page-title">PRODUCT NOT FOUND</h1><Link className="btn" href="/shop">BACK TO SHOP</Link></main>;
 const selectedProduct = product;
 function add() {
  let lines: CartLine[] = [];

  try {
    lines = JSON.parse(localStorage.getItem("xcl-cart") || "[]");
  } catch {}

  const existing = lines.find(
    x => x.product.id === selectedProduct.id
  );

  if (existing) {
    existing.quantity = Math.min(
      selectedProduct.stock,
      existing.quantity + qty
    );
  } else {
    lines.push({
      product: selectedProduct,
      quantity: qty
    });
  }

  localStorage.setItem("xcl-cart", JSON.stringify(lines));
  window.dispatchEvent(new Event("cart-change"));
  alert("Added to your bag.");
}
 return <main className="page-shell"><div className="detail-grid"><div className="detail-image"><Image src={product.image} alt={product.name} fill priority sizes="(max-width:650px) 100vw,55vw"/></div><div className="detail-info"><div className="section-kicker">{product.category.toUpperCase()}</div><h1>{product.name}</h1><div className="detail-price">{currency(product.price)}</div><p>{product.description}</p><div className="detail-specs"><div><span>ORIGIN</span><strong>{product.origin}</strong></div><div><span>ROAST LEVEL</span><strong>{product.roast}</strong></div><div><span>TASTING NOTES</span><strong>{product.notes}</strong></div><div><span>FORMAT</span><strong>{product.weight}</strong></div></div><p>GRIND: {product.grind} · IN STOCK: {product.stock}</p><div className="buy-row"><input className="qty" type="number" min="1" max={product.stock} value={qty} onChange={e=>setQty(Math.max(1,Math.min(product.stock,Number(e.target.value)||1)))}/><button className="btn" onClick={add}>ADD TO BAG ↗</button></div><p style={{fontSize:10,marginTop:18}}>Shipping calculated at checkout. Product availability may change.</p></div></div></main>;
}
