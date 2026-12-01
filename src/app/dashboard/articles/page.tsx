import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { PageHeader, Button } from '@/components/dashboard/ui';
import ArticleManagementConsole from '@/components/dashboard/ArticleManagementConsole';
import { getSessionUser } from '@/lib/serverAuth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Manajemen Artikel || Halo Bangun Dashboard',
  description: 'Tulis, terbitkan, sunting, dan hapus artikel konstruksi secara dinamis via Supabase.',
};

export default async function OwnerArticlesDashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect('/login?redirect=/dashboard/articles');
  }
  if (user.role !== 'OWNER') {
    redirect('/dashboard?forbidden=1&from=/dashboard/articles');
  }

  return (
    <DashboardLayout title="Manajemen Artikel">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <PageHeader
          breadcrumb="Konten Website & Publik"
          title="Manajemen Artikel & Edukasi Konstruksi (Supabase)"
          subtitle="Tulis artikel baru, atur status Draf/Published, dan kelola konten edukasi yang tampil otomatis di Beranda dan halaman /articles."
          action={
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link href="/dashboard" style={{ textDecoration: 'none' }}>
                <Button variant="secondary" icon="ri-arrow-left-line">
                  Dashboard
                </Button>
              </Link>
              <a href="/articles" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <Button variant="primary" icon="ri-external-link-line">
                  Lihat /articles
                </Button>
              </a>
            </div>
          }
        />

        <ArticleManagementConsole />
      </div>
    </DashboardLayout>
  );
}
