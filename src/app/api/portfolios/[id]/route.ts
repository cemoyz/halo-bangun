import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireOwnerSession } from '@/lib/serverAuth';
import { PortfolioCategoryValue } from '@/lib/contentLabels';
import { generateUniqueSlug } from '@/lib/uniqueSlug';
import { revalidatePortfolioCache } from '@/lib/publicQueries';

export const dynamic = 'force-dynamic';

const VALID_CATEGORIES: PortfolioCategoryValue[] = [
  'DESAIN_ARSITEKTUR',
  'PEMBANGUNAN_RENOVASI',
  'LEGALITAS_SEREMONIAL',
  'KOLASE',
];

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json({ success: false, error: 'ID portofolio tidak valid.' }, { status: 400 });
    }

    const portfolio = await prisma.portfolio.findUnique({ where: { id: targetId } });
    if (!portfolio) {
      return NextResponse.json({ success: false, error: 'Portofolio tidak ditemukan.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, portfolio });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memuat detail portofolio.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireOwnerSession();
    if (auth.error) return auth.error;

    const { id } = await params;
    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json({ success: false, error: 'ID portofolio tidak valid.' }, { status: 400 });
    }

    const existing = await prisma.portfolio.findUnique({ where: { id: targetId } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Portofolio tidak ditemukan.' }, { status: 404 });
    }

    const body = await request.json();
    const title = body.title !== undefined ? String(body.title).trim() : existing.title;
    const image_url = body.image_url !== undefined ? String(body.image_url).trim() : existing.image_url;
    const category = (body.category ?? existing.category) as PortfolioCategoryValue;

    if (!title || !image_url) {
      return NextResponse.json(
        { success: false, error: 'Judul proyek dan gambar utama wajib diisi.' },
        { status: 400 }
      );
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return NextResponse.json({ success: false, error: 'Kategori portofolio tidak valid.' }, { status: 400 });
    }

    const rawSlug = body.slug !== undefined ? String(body.slug).trim() : existing.slug;
    const slug = await generateUniqueSlug('portfolio', rawSlug || title, 'portofolio', targetId);
    const gallery_urls =
      body.gallery_urls !== undefined
        ? Array.isArray(body.gallery_urls)
          ? body.gallery_urls.map((u: unknown) => String(u || '').trim()).filter(Boolean)
          : []
        : existing.gallery_urls;

    const updated = await prisma.portfolio.update({
      where: { id: targetId },
      data: {
        title,
        slug,
        category,
        subcategory:
          body.subcategory !== undefined
            ? body.subcategory
              ? String(body.subcategory).trim()
              : null
            : existing.subcategory,
        client_name:
          body.client_name !== undefined
            ? body.client_name
              ? String(body.client_name).trim()
              : null
            : existing.client_name,
        location:
          body.location !== undefined
            ? body.location
              ? String(body.location).trim()
              : null
            : existing.location,
        image_url,
        gallery_urls,
        description:
          body.description !== undefined
            ? body.description
              ? String(body.description).trim()
              : null
            : existing.description,
        is_featured: body.is_featured !== undefined ? Boolean(body.is_featured) : existing.is_featured,
      },
    });

    revalidatePortfolioCache();

    return NextResponse.json({
      success: true,
      message: `Portofolio "${updated.title}" berhasil diperbarui.`,
      portfolio: updated,
    });
  } catch (error: any) {
    console.error('Error updating portfolio:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memperbarui portofolio.' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireOwnerSession();
    if (auth.error) return auth.error;

    const { id } = await params;
    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json({ success: false, error: 'ID portofolio tidak valid.' }, { status: 400 });
    }

    const existing = await prisma.portfolio.findUnique({ where: { id: targetId } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Portofolio tidak ditemukan.' }, { status: 404 });
    }

    await prisma.portfolio.delete({ where: { id: targetId } });
    revalidatePortfolioCache();

    return NextResponse.json({
      success: true,
      message: `Portofolio "${existing.title}" berhasil dihapus.`,
    });
  } catch (error: any) {
    console.error('Error deleting portfolio:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menghapus portofolio.' },
      { status: 500 }
    );
  }
}
