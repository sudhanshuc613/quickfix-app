import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Owner Console | QuickFix',
  robots: { index: false, follow: false, noarchive: true }
};

export default function ControlLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
