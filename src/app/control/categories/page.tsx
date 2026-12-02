import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { CategoryManager } from './category-manager';
import { AdminShell } from '@/components/admin-shell';
export const dynamic = 'force-dynamic';
export default async function CategoriesPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <AdminShell active="categories"><div className="admin-page-heading"><div><div className="eyebrow">SHOP STRUCTURE</div><h1>Product categories</h1><p>Create, edit or hide categories for verified catalog listings.</p></div></div><CategoryManager /></AdminShell>;
}
