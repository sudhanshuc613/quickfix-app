'use client';

import { useState } from 'react';
export type CartLine = { id: string; sku: string; slug: string; name: string; price: number; imageUrl: string; quantity: number; maxStock: number };
const KEY = 'quickfix-cart-v1';
export function AddToCartButton({ item }: { item: Omit<CartLine, 'quantity'> }) {
  const [added, setAdded] = useState(false);
  function add() {
    try {
      const current: CartLine[] = JSON.parse(localStorage.getItem(KEY) || '[]');
      const found = current.find((row) => row.id === item.id);
      const next = found ? current.map((row) => row.id === item.id ? { ...row, quantity: Math.min(row.quantity + 1, item.maxStock) } : row) : [...current, { ...item, quantity: 1 }];
      localStorage.setItem(KEY, JSON.stringify(next)); window.dispatchEvent(new Event('qf-cart-change')); setAdded(true); window.setTimeout(() => setAdded(false), 1800);
    } catch { setAdded(false); }
  }
  return <button type="button" className="button button-light add-cart-button" onClick={add}>{added ? 'Added to enquiry cart ✓' : 'Add to enquiry cart'}</button>;
}
