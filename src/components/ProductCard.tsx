import Link from "next/link";
import Image from "next/image";
import type { CoffeeProduct } from "@/lib/products";
import { currency } from "@/lib/money";
export default function ProductCard({product}:{product:CoffeeProduct}) {
  return <Link href={`/products/${product.slug}`} className="product-card">
    <div className="product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, 25vw"/><span className="image-arrow">↗</span></div>
    <div className="product-meta"><span>{product.category}</span><span>{currency(product.price)}</span></div>
    <h3>{product.name}</h3><p>{product.origin}</p>
  </Link>;
}
