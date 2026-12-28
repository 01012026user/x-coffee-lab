"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/products";
export default function Shop(){
 const [category,setCategory]=useState("All"),[query,setQuery]=useState(""),[sort,setSort]=useState("featured");
 const visible=useMemo(()=>{let p=products.filter(x=>(category==="All"||x.category===category)&&`${x.name} ${x.origin} ${x.notes}`.toLowerCase().includes(query.toLowerCase()));if(sort==="low")p.sort((a,b)=>a.price-b.price);if(sort==="high")p.sort((a,b)=>b.price-a.price);return p},[category,query,sort]);
 return <main className="page-shell"><div className="section-kicker">THE COLLECTION / 2026</div><h1 className="page-title">FIND YOUR<br/>NEXT FAVOURITE.</h1><p className="page-intro">Thoughtfully sourced. Carefully roasted. Explore coffees selected for their distinct character and exceptional quality.</p>
 <div className="shop-toolbar"><div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`filter-btn ${category===c?"active":""}`}>{c}</button>)}</div><div style={{display:"flex",gap:10}}><input className="search-input" placeholder="Search coffee..." value={query} onChange={e=>setQuery(e.target.value)}/><select className="search-input" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></div></div>
 <p style={{color:"#8f8981",fontSize:11,marginBottom:25}}>{visible.length} PRODUCTS</p><div className="product-grid">{visible.map(p=><ProductCard key={p.id} product={p}/>)}</div>{!visible.length&&<div className="empty-state">No products found. Try another search.</div>}</main>;
}
