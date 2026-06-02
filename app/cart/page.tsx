"use client";

import { useState } from "react";
import { addItem, getTotal, type CartItem } from "@/lib/cart";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);

  return (
    <main>
      <h1>Your cart</h1>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            {it.name} — ${it.priceUsd.toFixed(2)}
          </li>
        ))}
      </ul>
      <p>
        <strong>Total:</strong> ${getTotal(items).toFixed(2)}
      </p>
      <button
        type="button"
        onClick={() => setItems(addItem(items, { name: "Widget", priceUsd: 9.99 }))}
      >
        Add a widget
      </button>
    </main>
  );
}
