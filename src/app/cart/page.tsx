"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect,useState } from "react";
import type { CartLine } from "@/lib/cart";
import { currency } from "@/lib/money";
export default function CartPage(){
 const [lines,setLines]=useState<CartLine[]>([]);
 useEffect(()=>{try{setLines(JSON.parse(localStorage.getItem("xcl-cart")||"[]"))}catch{}},[]);
 function save(next:CartLine[]){setLines(next);localStorage.setItem("xcl-cart",JSON.stringify(next));window.dispatchEvent(new Event("cart-change"))}
 const subtotal=lines.reduce((n,x)=>n+x.product.price*x.quantity,0);
 return <main className="page-shell"><div className="section-kicker">YOUR SELECTION</div><h1 className="page-title">THE BAG.</h1>{!lines.length?<div className="empty-state"><h2>Your bag is waiting.</h2><p>Discover coffees selected for your next ritual.</p><Link className="btn" href="/shop">EXPLORE COFFEE ↗</Link></div>:<><table className="cart-table"><thead><tr><th>PRODUCT</th><th>PRICE</th><th>QUANTITY</th><th>TOTAL</th><th></th></tr></thead><tbody>{lines.map(line=><tr key={line.product.id}><td><div className="cart-product"><Image className="cart-thumb" src={line.product.image} alt={line.product.name} width={74} height={84}/><div><strong>{line.product.name}</strong><div style={{color:"#89837b",marginTop:6}}>{line.product.weight} · {line.product.grind}</div></div></div></td><td>{currency(line.product.price)}</td><td><input className="qty" type="number" min="1" max={line.product.stock} value={line.quantity} onChange={e=>save(lines.map(x=>x.product.id===line.product.id?{...x,quantity:Math.max(1,Math.min(x.product.stock,Number(e.target.value)||1))}:x))}/></td><td>{currency(line.product.price*line.quantity)}</td><td><button className="filter-btn" onClick={()=>save(lines.filter(x=>x.product.id!==line.product.id))}>REMOVE</button></td></tr>)}</tbody></table><div className="cart-summary"><div className="summary-line"><span>SUBTOTAL</span><strong>{currency(subtotal)}</strong></div><div className="summary-line"><span>SHIPPING</span><span>Calculated at checkout</span></div><div className="summary-line summary-total"><strong>ESTIMATED TOTAL</strong><strong>{currency(subtotal)}</strong></div><p style={{color:"#8c867e",fontSize:10,lineHeight:1.7}}>Shipping fees are calculated based on destination. Taxes or duties may apply to international orders.</p><Link className="btn" style={{width:"100%",marginTop:12}} href="/checkout">PROCEED TO CHECKOUT ↗</Link></div></>}</main>;
}
