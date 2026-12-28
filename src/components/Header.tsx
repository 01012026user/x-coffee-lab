"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
export default function Header() {
  const [open,setOpen]=useState(false);
  const [count,setCount]=useState(0);
  useEffect(()=>{ const sync=()=>{try{setCount(JSON.parse(localStorage.getItem("xcl-cart")||"[]").reduce((n:number,x:any)=>n+x.quantity,0))}catch{setCount(0)}}; sync(); window.addEventListener("storage",sync); window.addEventListener("cart-change",sync); return()=>{window.removeEventListener("storage",sync);window.removeEventListener("cart-change",sync)};},[]);
  return <header className="site-header"><Link href="/" className="brand">X<span>COFFEE</span>LAB<small>BEYOND COFFEE. INTO THE LAB.</small></Link>
    <nav className={open?"nav open":"nav"}><Link href="/shop" onClick={()=>setOpen(false)}>SHOP</Link><a href="/#story" onClick={()=>setOpen(false)}>OUR STORY</a><a href="/#craft" onClick={()=>setOpen(false)}>THE CRAFT</a><Link href="/admin" onClick={()=>setOpen(false)}>ADMIN</Link></nav>
    <div className="header-actions"><Link href="/cart" className="cart-link"><ShoppingBag size={17}/> <span>BAG ({count})</span></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
  </header>;
}
