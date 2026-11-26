import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { PublicFooter, PublicHeader } from '@/components/seo-page';
export const dynamic = 'force-dynamic';
export async function generateMetadata(): Promise<Metadata> {
  let count = 0;
  try { count = await prisma.product.count({ where: { status: 'PUBLISHED', stock: { gt: 0 } } }); } catch { /* Empty catalogue stays out of search until the database is reachable. */ }
  return {
    title: 'RO Spare Parts Shop | QuickFix Patna',
    alternates: { canonical: '/shop' },
    description: 'Browse published RO purifier spare-parts listings. Confirm compatibility, stock and price before purchase.',
    robots: { index: count > 0, follow: true }
  };
}
export default async function ShopPage() {
  let categories: { id: string; name: string; slug: string }[] = [];
  let products: { id: string; name: string; slug: string; price: number; mrp: number | null; stock: number; imageUrl: string | null; category: { name: string; slug: string } | null; brand: { name: string } | null }[] = [];
  try { [categories, products] = await Promise.all([prisma.category.findMany({ where: { active: true, products: { some: { status: 'PUBLISHED', stock: { gt: 0 } } } }, orderBy: { name: 'asc' }, select: { id: true, name: true, slug: true } }), prisma.product.findMany({ where: { status: 'PUBLISHED', stock: { gt: 0 } }, orderBy: { createdAt: 'desc' }, take: 100, select: { id: true, name: true, slug: true, price: true, mrp: true, stock: true, imageUrl: true, category: { select: { name: true, slug: true } }, brand: { select: { name: true } } } })]); } catch { /* Show a safe empty state if the database is temporarily unavailable. */ }
  return <main className="seo-page"><PublicHeader /><section className="seo-hero"><div className="container seo-hero-inner"><div><div className="eyebrow">QUICKFIX · RO SPARES</div><h1>RO parts & accessories</h1><p>Browse published catalogue items. Check model compatibility, stock and final price with QuickFix before ordering. Online checkout is not active yet.</p></div><div className="seo-hero-card"><span className="seo-card-mark">QF</span><b>Confirm compatibility</b><p>Send your purifier model and part requirement before buying.</p></div></div></section><section className="section"><div className="container">{categories.length > 0 && <><div className="eyebrow">CATEGORIES</div><div className="brand-pills shop-categories">{categories.map((c) => <Link key={c.id} href={`/shop/category/${c.slug}`}>{c.name}<span>↗</span></Link>)}</div></>}<div className="shop-head"><div><div className="eyebrow">PUBLISHED CATALOG</div><h2>Available catalogue items</h2></div><span>Availability may change; confirm before ordering.</span></div>{products.length === 0 ? <div className="admin-empty shop-empty">No catalogue items are currently listed. Contact QuickFix with your purifier model and part requirement to enquire.</div> : <div className="product-grid">{products.map((p) => <Link className="store-card" href={`/shop/${p.slug}`} key={p.id}>{p.imageUrl ? <img src={p.imageUrl} alt={p.name} loading="lazy" /> : <div className="store-placeholder">RO<br/>PART</div>}<small>{p.brand?.name || p.category?.name || 'RO spare part'}</small><b>{p.name}</b><span className="store-price">₹{p.price.toLocaleString('en-IN')}{p.mrp && p.mrp > p.price && <del>₹{p.mrp.toLocaleString('en-IN')}</del>}</span><em>{p.stock > 0 ? 'Check stock' : 'Out of stock'}</em></Link>)}</div>}</div></section><PublicFooter /></main>;
}
