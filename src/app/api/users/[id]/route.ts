import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import { verifyToken, hashPassword, COOKIE_NAME } from '@/lib/auth';
import { Role } from '@/lib/rbac';

export const dynamic = 'force-dynamic';

const VALID_ROLES: Role[] = ['OWNER', 'FINANCE', 'PM', 'MANDOR', 'CLIENT'];

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

async function requireOwner() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const user = token ? await verifyToken(token) : null;

  if (!user) {
    return { error: NextResponse.json({ success: false, error: 'Tidak terautentikasi' }, { status: 401 }) };
  }
  if (user.role !== 'OWNER') {
    return {
      error: NextResponse.json(
        { success: false, error: 'Akses ditolak: Hanya Direktur / Owner yang dapat mengelola user' },
        { status: 403 }
      ),
    };
  }
  return { user };
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireOwner();
    if (auth.error) return auth.error;

    const { id } = await params;
    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json({ success: false, error: 'ID user tidak valid.' }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { id: targetId } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'User tidak ditemukan.' }, { status: 404 });
    }

    const body = await request.json();
    const name = (body.name ?? existing.name).trim();
    const email = (body.email ?? existing.email).toLowerCase().trim();
    const role = (body.role ?? existing.role) as Role;
    const phone = body.phone !== undefined ? (body.phone ? String(body.phone).trim() : null) : existing.phone;
    const designation =
      body.designation !== undefined
        ? body.designation
          ? String(body.designation).trim()
          : null
        : existing.designation;
    const avatar =
      body.avatar !== undefined ? (body.avatar ? String(body.avatar).trim() : '/avatar.png') : existing.avatar;
    const newPassword = body.password ? String(body.password) : '';

    if (!name || !email) {
      return NextResponse.json({ success: false, error: 'Nama dan email wajib diisi.' }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Format email tidak valid.' }, { status: 400 });
    }

    if (!VALID_ROLES.includes(role)) {
      return NextResponse.json({ success: false, error: 'Role user tidak valid.' }, { status: 400 });
    }

    if (newPassword && newPassword.length < 6) {
      return NextResponse.json({ success: false, error: 'Kata sandi baru minimal 6 karakter.' }, { status: 400 });
    }

    // Prevent removing the last OWNER account
    if (existing.role === 'OWNER' && role !== 'OWNER') {
      const ownerCount = await prisma.user.count({ where: { role: 'OWNER' } });
      if (ownerCount <= 1) {
        return NextResponse.json(
          { success: false, error: 'Tidak dapat mengubah role Owner terakhir di sistem.' },
          { status: 400 }
        );
      }
    }

    // Check email collision
    if (email !== existing.email) {
      const emailOwner = await prisma.user.findUnique({ where: { email } });
      if (emailOwner && emailOwner.id !== targetId) {
        return NextResponse.json(
          { success: false, error: `Email "${email}" sudah dipakai oleh user lain.` },
          { status: 409 }
        );
      }
    }

    const updateData: any = {
      name,
      email,
      role,
      phone,
      designation,
      avatar,
    };

    if (newPassword) {
      updateData.password = hashPassword(newPassword);
    }

    const updated = await prisma.user.update({
      where: { id: targetId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        avatar: true,
        designation: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            clientProjects: true,
            pmProjects: true,
            dailyReports: true,
            payrolls: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: `Data user "${updated.name}" berhasil diperbarui.`,
      user: updated,
    });
  } catch (error: any) {
    console.error('Error updating user:', error);
    return NextResponse.json({ success: false, error: error.message || 'Gagal memperbarui user' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireOwner();
    if (auth.error) return auth.error;

    const { id } = await params;
    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json({ success: false, error: 'ID user tidak valid.' }, { status: 400 });
    }

    if (auth.user && auth.user.id === targetId) {
      return NextResponse.json(
        { success: false, error: 'Anda tidak dapat menghapus akun yang sedang digunakan.' },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { id: targetId } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'User tidak ditemukan.' }, { status: 404 });
    }

    if (existing.role === 'OWNER') {
      const ownerCount = await prisma.user.count({ where: { role: 'OWNER' } });
      if (ownerCount <= 1) {
        return NextResponse.json(
          { success: false, error: 'Tidak dapat menghapus satu-satunya akun Owner.' },
          { status: 400 }
        );
      }
    }

    await prisma.user.delete({ where: { id: targetId } });

    return NextResponse.json({
      success: true,
      message: `User "${existing.name}" berhasil dihapus dari Supabase.`,
    });
  } catch (error: any) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ success: false, error: error.message || 'Gagal menghapus user' }, { status: 500 });
  }
}
