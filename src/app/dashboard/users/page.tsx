import React from 'react';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken, COOKIE_NAME } from '@/lib/auth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { PageHeader, Button } from '@/components/dashboard/ui';
import UsersManagementConsole from '@/components/dashboard/UsersManagementConsole';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Manajemen User || Halo Bangun Dashboard',
  description: 'Kelola akun pengguna, role akses (RBAC), dan kredensial login terintegrasi dengan Supabase.',
};

export default async function UsersDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const user = token ? await verifyToken(token) : null;

  if (!user) {
    redirect('/login?redirect=/dashboard/users');
  }

  if (user.role !== 'OWNER') {
    redirect('/dashboard?forbidden=1&from=/dashboard/users');
  }

  return (
    <DashboardLayout title="Manajemen User">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <PageHeader
          breadcrumb="Pengaturan Sistem"
          title="Manajemen User & Hak Akses (Supabase)"
          subtitle="Tambah akun tim internal & klien, ubah role RBAC, perbarui profil, dan reset kata sandi langsung ke database Supabase."
          action={
            <Link href="/dashboard" style={{ textDecoration: 'none' }}>
              <Button variant="secondary" icon="ri-arrow-left-line">
                Kembali ke Dashboard
              </Button>
            </Link>
          }
        />

        <UsersManagementConsole currentUserId={user.id} />
      </div>
    </DashboardLayout>
  );
}
