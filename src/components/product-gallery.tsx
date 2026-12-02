'use client';
import { useState } from 'react';
export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [selected, setSelected] = useState(0);
  const unique = [...new Set(images.filter(Boolean))].slice(0, 9);
  if (!unique.length) return <div className="product-image-large"><div className="store-placeholder">RO<br/>PART</div></div>;
  return <div className="product-gallery"><div className="product-image-large"><img src={unique[selected]} alt={`${title} product photo ${selected + 1}`} /></div>{unique.length > 1 && <div className="product-gallery-thumbs">{unique.map((image, index) => <button type="button" key={image} onClick={() => setSelected(index)} aria-label={`Show product photo ${index + 1}`} aria-pressed={selected === index} className={selected === index ? 'selected' : ''}><img src={image} alt="" /></button>)}</div>}</div>;
}
