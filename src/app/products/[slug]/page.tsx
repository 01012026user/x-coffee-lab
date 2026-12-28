
"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/lib/products";
import { currency } from "@/lib/money";
import type { CartLine } from "@/lib/cart";

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const [qty, setQty] = useState(1);

  const selectedProduct = products.find(
    (p) => p.slug === params.slug
  );

  if (!selectedProduct) {
    return (
      <main className="page-shell">
        <h1 className="page-title">PRODUCT NOT FOUND</h1>
        <Link className="btn" href="/shop">
          BACK TO SHOP
        </Link>
      </main>
    );
  }

  const add = () => {
    let lines: CartLine[] = [];

    try {
      lines = JSON.parse(
        localStorage.getItem("xcl-cart") || "[]"
      );
    } catch {
      lines = [];
    }

    const existing = lines.find(
      (x) => x.product.id === selectedProduct.id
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

    localStorage.setItem(
      "xcl-cart",
      JSON.stringify(lines)
    );

    window.dispatchEvent(new Event("cart-change"));
    alert("Added to your bag.");
  };

  return (
    <main className="page-shell">
      <div className="detail-grid">
        <div className="detail-image">
          <Image
            src={selectedProduct.image}
            alt={selectedProduct.name}
            fill
            priority
            sizes="(max-width:650px) 100vw,55vw"
          />
        </div>

        <div className="detail-info">
          <div className="section-kicker">
            {selectedProduct.category.toUpperCase()}
          </div>

          <h1>{selectedProduct.name}</h1>

          <div className="detail-price">
            {currency(selectedProduct.price)}
          </div>

          <p>{selectedProduct.description}</p>

          <div className="detail-specs">
            <div>
              <span>ORIGIN</span>
              <strong>{selectedProduct.origin}</strong>
            </div>

            <div>
              <span>ROAST LEVEL</span>
              <strong>{selectedProduct.roast}</strong>
            </div>

            <div>
              <span>TASTING NOTES</span>
              <strong>{selectedProduct.notes}</strong>
            </div>

            <div>
              <span>FORMAT</span>
              <strong>{selectedProduct.weight}</strong>
            </div>
          </div>

          <p>
            GRIND: {selectedProduct.grind} · IN STOCK: {selectedProduct.stock}
          </p>

          <div className="buy-row">
            <input
              className="qty"
              type="number"
              min="1"
              max={selectedProduct.stock}
              value={qty}
              onChange={(e) =>
                setQty(
                  Math.max(
                    1,
                    Math.min(
                      selectedProduct.stock,
                      Number(e.target.value) || 1
                    )
                  )
                )
              }
            />

            <button className="btn" onClick={add}>
              ADD TO BAG ↗
            </button>
          </div>

          <p style={{ fontSize: 10, marginTop: 18 }}>
            Shipping calculated at checkout. Product availability may change.
          </p>
        </div>
      </div>
    </main>
  );
}
