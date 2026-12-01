import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireOwnerSession } from '@/lib/serverAuth';
import { ArticleStatusValue } from '@/lib/contentLabels';
import { generateUniqueSlug } from '@/lib/uniqueSlug';
import { revalidateArticleCache } from '@/lib/publicQueries';

export const dynamic = 'force-dynamic';

const VALID_STATUSES: ArticleStatusValue[] = ['DRAFT', 'PUBLISHED'];

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json({ success: false, error: 'ID artikel tidak valid.' }, { status: 400 });
    }

    const article = await prisma.article.findUnique({
      where: { id: targetId },
      include: {
        author: {
          select: { id: true, name: true, designation: true },
        },
      },
    });

    if (!article) {
      return NextResponse.json({ success: false, error: 'Artikel tidak ditemukan.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, article });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memuat detail artikel.' },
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
      return NextResponse.json({ success: false, error: 'ID artikel tidak valid.' }, { status: 400 });
    }

    const existing = await prisma.article.findUnique({ where: { id: targetId } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Artikel tidak ditemukan.' }, { status: 404 });
    }

    const body = await request.json();
    const title = body.title !== undefined ? String(body.title).trim() : existing.title;
    const content = body.content !== undefined ? String(body.content).trim() : existing.content;
    const status = (body.status ?? existing.status) as ArticleStatusValue;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: 'Judul artikel dan isi konten wajib diisi.' },
        { status: 400 }
      );
    }

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ success: false, error: 'Status artikel tidak valid.' }, { status: 400 });
    }

    const rawSlug = body.slug !== undefined ? String(body.slug).trim() : existing.slug;
    const slug = await generateUniqueSlug('article', rawSlug || title, 'artikel', targetId);

    let publishedAt = existing.published_at;
    if (body.published_at) {
      const parsed = new Date(body.published_at);
      if (!Number.isNaN(parsed.getTime())) {
        publishedAt = parsed;
      }
    }

    const updated = await prisma.article.update({
      where: { id: targetId },
      data: {
        title,
        slug,
        excerpt:
          body.excerpt !== undefined
            ? body.excerpt
              ? String(body.excerpt).trim()
              : null
            : existing.excerpt,
        content,
        cover_image:
          body.cover_image !== undefined
            ? body.cover_image
              ? String(body.cover_image).trim()
              : null
            : existing.cover_image,
        category:
          body.category !== undefined
            ? body.category
              ? String(body.category).trim()
              : 'Edukasi Konstruksi'
            : existing.category,
        status,
        published_at: publishedAt,
      },
      include: {
        author: {
          select: { id: true, name: true, designation: true },
        },
      },
    });

    revalidateArticleCache(updated.slug);
    if (existing.slug !== updated.slug) {
      revalidateArticleCache(existing.slug);
    }

    return NextResponse.json({
      success: true,
      message: `Artikel "${updated.title}" berhasil diperbarui.`,
      article: updated,
    });
  } catch (error: any) {
    console.error('Error updating article:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memperbarui artikel.' },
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
      return NextResponse.json({ success: false, error: 'ID artikel tidak valid.' }, { status: 400 });
    }

    const existing = await prisma.article.findUnique({ where: { id: targetId } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Artikel tidak ditemukan.' }, { status: 404 });
    }

    await prisma.article.delete({ where: { id: targetId } });
    revalidateArticleCache(existing.slug);

    return NextResponse.json({
      success: true,
      message: `Artikel "${existing.title}" berhasil dihapus.`,
    });
  } catch (error: any) {
    console.error('Error deleting article:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menghapus artikel.' },
      { status: 500 }
    );
  }
}
