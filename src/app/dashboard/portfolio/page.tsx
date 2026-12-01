import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { PageHeader, Button } from '@/components/dashboard/ui';
import PortfolioManagementConsole from '@/components/dashboard/PortfolioManagementConsole';
import { getSessionUser } from '@/lib/serverAuth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Manajemen Portofolio || Halo Bangun Dashboard',
  description: 'Kelola daftar proyek portofolio, foto galeri, kategori, dan item unggulan secara dinamis via Supabase.',
};

export default async function OwnerPortfolioDashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect('/login?redirect=/dashboard/portfolio');
  }
  if (user.role !== 'OWNER') {
    redirect('/dashboard?forbidden=1&from=/dashboard/portfolio');
  }

  return (
    <DashboardLayout title="Manajemen Portofolio">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <PageHeader
          breadcrumb="Konten Website & Publik"
          title="Manajemen Portofolio Proyek (Supabase)"
          subtitle="Tambah, edit, tandai unggulan, dan hapus proyek portofolio yang tampil otomatis di Beranda dan halaman /portfolio."
          action={
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link href="/dashboard" style={{ textDecoration: 'none' }}>
                <Button variant="secondary" icon="ri-arrow-left-line">
                  Dashboard
                </Button>
              </Link>
              <a href="/portfolio" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <Button variant="primary" icon="ri-external-link-line">
                  Lihat /portfolio
                </Button>
              </a>
            </div>
          }
        />

        <PortfolioManagementConsole />
      </div>
    </DashboardLayout>
  );
}
