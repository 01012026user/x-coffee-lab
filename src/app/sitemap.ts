import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
export default function sitemap():MetadataRoute.Sitemap{
 const base=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
 return [{url:base},{url:`${base}/shop`},{url:`${base}/cart`},...products.map(p=>({url:`${base}/products/${p.slug}`}))];
}
