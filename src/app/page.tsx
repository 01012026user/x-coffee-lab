import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
export default function Home(){
 return <main>
  <section className="hero"><div className="hero-content"><div className="eyebrow">SPECIALTY COFFEE · EST. 2026</div><h1>COFFEE<br/>BEYOND<br/>ORDINARY.</h1><p>Explore the art, science, and extraordinary world of specialty coffee. A considered approach to every origin, every roast, every cup.</p><Link className="btn" href="/shop">EXPLORE OUR COFFEE <span>↗</span></Link></div></section>
  <section className="section"><div className="section-head"><div><div className="section-kicker">CURATED SELECTION / 01</div><h2>THE LAB PICKS.</h2></div><Link className="text-link" href="/shop">VIEW ALL COFFEE ↗</Link></div><div className="product-grid">{products.slice(0,3).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
  <section className="story" id="story"><div className="story-image"/><div className="story-copy"><div className="section-kicker">OUR PHILOSOPHY</div><h2>CURIOUS BY<br/>NATURE.</h2><p>We believe exceptional coffee begins with curiosity. From the farms we partner with to the details of every roast, we look closer, ask better questions, and celebrate the people and processes behind every cup.</p><Link className="text-link" href="/shop">DISCOVER OUR APPROACH ↗</Link></div></section>
  <section className="manifesto" id="craft"><div className="section-kicker">BEYOND THE BEAN</div><h2>“Great coffee is not simply made. It is explored, understood, and experienced.”</h2><p>ORIGIN. PROCESS. PRECISION. PASSION.</p></section>
  <section className="section"><div className="section-head"><div><div className="section-kicker">OBJECTS OF DAILY RITUAL</div><h2>TOOLS FOR THE CRAFT.</h2></div><Link className="text-link" href="/shop">SHOP THE COLLECTION ↗</Link></div><div className="product-grid">{products.slice(3,6).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
 </main>;
}
