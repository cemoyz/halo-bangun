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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const search = (searchParams.get('search') || '').trim();

    const where: any = {};
    if (category && VALID_CATEGORIES.includes(category as PortfolioCategoryValue)) {
      where.category = category;
    }
    if (featured === 'true') {
      where.is_featured = true;
    }
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { subcategory: { contains: search, mode: 'insensitive' } },
        { client_name: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } },
      ];
    }

    const portfolios = await prisma.portfolio.findMany({
      where,
      orderBy: [{ is_featured: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json(
      { success: true, portfolios },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } }
    );
  } catch (error: any) {
    console.error('Error fetching portfolios:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memuat daftar portofolio.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireOwnerSession();
    if (auth.error) return auth.error;

    const body = await request.json();
    const title = String(body.title || '').trim();
    const image_url = String(body.image_url || '').trim();
    const category = (body.category || 'DESAIN_ARSITEKTUR') as PortfolioCategoryValue;

    if (!title || !image_url) {
      return NextResponse.json(
        { success: false, error: 'Judul proyek dan gambar utama wajib diisi.' },
        { status: 400 }
      );
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return NextResponse.json({ success: false, error: 'Kategori portofolio tidak valid.' }, { status: 400 });
    }

    const slug = await generateUniqueSlug('portfolio', String(body.slug || '').trim() || title, 'portofolio');
    const gallery_urls = Array.isArray(body.gallery_urls)
      ? body.gallery_urls.map((u: unknown) => String(u || '').trim()).filter(Boolean)
      : [];

    const created = await prisma.portfolio.create({
      data: {
        title,
        slug,
        category,
        subcategory: body.subcategory ? String(body.subcategory).trim() : null,
        client_name: body.client_name ? String(body.client_name).trim() : null,
        location: body.location ? String(body.location).trim() : null,
        image_url,
        gallery_urls,
        description: body.description ? String(body.description).trim() : null,
        is_featured: Boolean(body.is_featured),
      },
    });
    revalidatePortfolioCache();

    return NextResponse.json(
      {
        success: true,
        message: `Portofolio "${created.title}" berhasil ditambahkan.`,
        portfolio: created,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating portfolio:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menambahkan portofolio.' },
      { status: 500 }
    );
  }
}
