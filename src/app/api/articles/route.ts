import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireOwnerSession } from '@/lib/serverAuth';
import { ArticleStatusValue } from '@/lib/contentLabels';
import { generateUniqueSlug } from '@/lib/uniqueSlug';
import { revalidateArticleCache } from '@/lib/publicQueries';

export const dynamic = 'force-dynamic';

const VALID_STATUSES: ArticleStatusValue[] = ['DRAFT', 'PUBLISHED'];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get('all') === 'true';
    const statusParam = searchParams.get('status');
    const category = (searchParams.get('category') || '').trim();
    const search = (searchParams.get('search') || '').trim();

    if (includeAll || statusParam === 'DRAFT') {
      const auth = await requireOwnerSession();
      if (auth.error) return auth.error;
    }

    const where: any = {};
    if (includeAll) {
      if (statusParam && VALID_STATUSES.includes(statusParam as ArticleStatusValue)) {
        where.status = statusParam;
      }
    } else {
      where.status = 'PUBLISHED';
    }

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } },
      ];
    }

    const articles = await prisma.article.findMany({
      where,
      include: {
        author: {
          select: { id: true, name: true, designation: true },
        },
      },
      orderBy: [{ published_at: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json(
      { success: true, articles },
      {
        headers: includeAll
          ? { 'Cache-Control': 'no-store' }
          : { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
      }
    );
  } catch (error: any) {
    console.error('Error fetching articles:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memuat daftar artikel.' },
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
    const content = String(body.content || '').trim();
    const status = (body.status || 'PUBLISHED') as ArticleStatusValue;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: 'Judul artikel dan isi konten wajib diisi.' },
        { status: 400 }
      );
    }

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ success: false, error: 'Status artikel tidak valid.' }, { status: 400 });
    }

    const slug = await generateUniqueSlug('article', String(body.slug || '').trim() || title, 'artikel');
    const publishedAt = body.published_at ? new Date(body.published_at) : new Date();

    const created = await prisma.article.create({
      data: {
        title,
        slug,
        excerpt: body.excerpt ? String(body.excerpt).trim() : null,
        content,
        cover_image: body.cover_image ? String(body.cover_image).trim() : null,
        category: body.category ? String(body.category).trim() : 'Edukasi Konstruksi',
        status,
        author_id: auth.user.id,
        published_at: Number.isNaN(publishedAt.getTime()) ? new Date() : publishedAt,
      },
      include: {
        author: {
          select: { id: true, name: true, designation: true },
        },
      },
    });
    revalidateArticleCache(created.slug);

    return NextResponse.json(
      {
        success: true,
        message: `Artikel "${created.title}" berhasil disimpan.`,
        article: created,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating article:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menyimpan artikel.' },
      { status: 500 }
    );
  }
}
