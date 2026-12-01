import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import { verifyToken, hashPassword, COOKIE_NAME } from '@/lib/auth';
import { Role } from '@/lib/rbac';

export const dynamic = 'force-dynamic';

const VALID_ROLES: Role[] = ['OWNER', 'FINANCE', 'PM', 'MANDOR', 'CLIENT'];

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

export async function GET(request: NextRequest) {
  try {
    const auth = await requireOwner();
    if (auth.error) return auth.error;

    const { searchParams } = new URL(request.url);
    const roleFilter = searchParams.get('role');
    const search = (searchParams.get('search') || '').trim();

    const where: any = {};
    if (roleFilter && VALID_ROLES.includes(roleFilter as Role)) {
      where.role = roleFilter as Role;
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search, mode: 'insensitive' } },
        { designation: { contains: search, mode: 'insensitive' } },
      ];
    }

    const users = await prisma.user.findMany({
      where,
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
      orderBy: [{ role: 'asc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ success: true, users });
  } catch (error: any) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ success: false, error: error.message || 'Gagal memuat daftar user' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireOwner();
    if (auth.error) return auth.error;

    const body = await request.json();
    const name = (body.name || '').trim();
    const email = (body.email || '').toLowerCase().trim();
    const password = String(body.password || '');
    const role = body.role as Role;
    const phone = body.phone ? String(body.phone).trim() : null;
    const designation = body.designation ? String(body.designation).trim() : null;
    const avatar = body.avatar ? String(body.avatar).trim() : '/avatar.png';

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Nama lengkap, email, dan kata sandi wajib diisi.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Format email tidak valid.' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Kata sandi minimal 6 karakter.' },
        { status: 400 }
      );
    }

    if (!VALID_ROLES.includes(role)) {
      return NextResponse.json({ success: false, error: 'Role user tidak valid.' }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: `Email "${email}" sudah terdaftar di database.` },
        { status: 409 }
      );
    }

    const created = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword(password),
        role,
        phone,
        designation,
        avatar: avatar || '/avatar.png',
      },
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

    return NextResponse.json(
      {
        success: true,
        message: `User "${created.name}" (${created.role}) berhasil ditambahkan ke Supabase.`,
        user: created,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating user:', error);
    return NextResponse.json({ success: false, error: error.message || 'Gagal membuat user baru' }, { status: 500 });
  }
}
