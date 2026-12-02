import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getBusinessProfile } from '@/lib/business-profile';
import { breadcrumbSchema } from '@/lib/seo-schema';
import { PublicFooter, PublicHeader } from '@/components/seo-page';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { ProductGallery } from '@/components/product-gallery';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };
async function getProduct(slug: string) { return prisma.product.findFirst({ where: { slug, status: 'PUBLISHED' }, include: { brand: true, category: true } }); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  return p ? {
    title: p.seoTitle || `${p.name} | QuickFix RO Parts`,
    description: p.seoDescription || p.description.slice(0, 155) || `Enquire about ${p.name} compatibility and current availability.`,
    alternates: { canonical: `/shop/${p.slug}` },
    robots: { index: p.stock > 0, follow: true }
  } : { title: 'RO Part | QuickFix', robots: { index: false, follow: true } };
}
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, profile] = await Promise.all([getProduct(slug), getBusinessProfile()]);
  if (!product) notFound();
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi QuickFix, please confirm compatibility and availability for ${product.name} (SKU ${product.sku}). My purifier model is `)}`;
  const schema = { '@context': 'https://schema.org', '@type': 'Product', name: product.name, description: product.description, sku: product.sku, image: [product.imageUrl, ...(product.galleryUrls || [])].filter(Boolean), brand: product.brand ? { '@type': 'Brand', name: product.brand.name } : undefined };
  const crumbsLd = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'RO parts', path: '/shop' },
    ...(product.category ? [{ name: product.category.name, path: `/shop/category/${product.category.slug}` }] : []),
    { name: product.name, path: `/shop/${product.slug}` }
  ]);
  return <main className="seo-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd).replace(/</g, '\\u003c') }} /><PublicHeader /><div className="container crumbs"><Link href="/">Home</Link><span>›</span><Link href="/shop">Shop</Link>{product.category && <><span>›</span><Link href={`/shop/category/${product.category.slug}`}>{product.category.name}</Link></>}<span>›</span><span>{product.name}</span></div><section className="section product-detail"><div className="container product-detail-grid"><ProductGallery images={[product.imageUrl || '', ...(product.galleryUrls || [])]} title={product.name} /><div className="product-detail-copy"><div className="eyebrow">{product.brand?.name || product.category?.name || 'RO SPARE PART'}</div><h1>{product.name}</h1><p className="body-copy">{product.description || 'Contact the team to confirm model compatibility and part details.'}</p><div className="product-detail-price">₹{product.price.toLocaleString('en-IN')}{product.mrp && product.mrp > product.price && <del>₹{product.mrp.toLocaleString('en-IN')}</del>}</div><p className="stock-line">{product.stock > 0 ? 'Availability must be confirmed before ordering.' : 'Currently out of stock; contact the team to enquire.'}</p><div className="product-specs"><div><span>SKU</span><b>{product.sku}</b></div><div><span>HSN</span><b>{product.hsn || 'Confirm with seller'}</b></div><div><span>GST</span><b>{product.gstPercent}% (verify on invoice)</b></div></div>{product.specifications?.length > 0 && <dl className="product-spec-list">{product.specifications.map((item, index) => { const split = item.indexOf(':'); const label = split > -1 ? item.slice(0, split).trim() : `Detail ${index + 1}`; const value = split > -1 ? item.slice(split + 1).trim() : item; return <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>; })}</dl>}<div className="product-actions"><AddToCartButton item={{ id: product.id, sku: product.sku, slug: product.slug, name: product.name, price: product.price, imageUrl: product.imageUrl || '', maxStock: product.stock }} /><a className="button button-orange" href={wa}>Ask about this part <span>→</span></a><p>Cart is an enquiry list only. Confirm model compatibility, live stock, final price, tax, delivery, returns and payment terms before placing an order.</p></div></div></div></section><PublicFooter /></main>;
}
