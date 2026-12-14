import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin - ELLIXORRR',
  description: 'Admin dashboard for ELLIXORRR website content management',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}