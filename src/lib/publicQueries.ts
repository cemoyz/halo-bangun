import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache';
import prisma from '@/lib/prisma';
import { getAllLandingContent } from '@/lib/landingContent';

const getLandingContentCached = unstable_cache(
  async () => await getAllLandingContent(),
  ['public-landing-content'],
  { tags: ['landing-content'], revalidate: 60 }
);

export async function getCachedLandingContent() {
  return await getLandingContentCached();
}

const getPortfoliosCached = (limitKey: string, limit?: number) =>
  unstable_cache(
    async () =>
      await prisma.portfolio.findMany({
        orderBy: [{ is_featured: 'desc' }, { createdAt: 'desc' }],
        ...(limit ? { take: limit } : {}),
      }),
    ['public-portfolios', limitKey],
    { tags: ['portfolios'], revalidate: 60 }
  )();

export async function getCachedPortfolios(limit?: number) {
  try {
    return await getPortfoliosCached(limit ? String(limit) : 'all', limit);
  } catch (err) {
    console.error('Error loading cached portfolios:', err);
    return [];
  }
}

const getPublishedArticlesCached = (limitKey: string, limit?: number) =>
  unstable_cache(
    async () =>
      await prisma.article.findMany({
        where: { status: 'PUBLISHED' },
        include: { author: { select: { name: true } } },
        orderBy: [{ published_at: 'desc' }, { createdAt: 'desc' }],
        ...(limit ? { take: limit } : {}),
      }),
    ['public-published-articles', limitKey],
    { tags: ['articles'], revalidate: 60 }
  )();

export async function getCachedPublishedArticles(limit?: number) {
  try {
    return await getPublishedArticlesCached(limit ? String(limit) : 'all', limit);
  } catch (err) {
    console.error('Error loading cached articles:', err);
    return [];
  }
}

export function revalidateLandingCache() {
  revalidateTag('landing-content', 'max');
  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/portfolio');
  revalidatePath('/articles');
  revalidatePath('/layanan');
}

export function revalidatePortfolioCache() {
  revalidateTag('portfolios', 'max');
  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/portfolio');
}

export function revalidateArticleCache(slug?: string) {
  revalidateTag('articles', 'max');
  revalidatePath('/');
  revalidatePath('/articles');
  if (slug) {
    revalidatePath(`/articles/${slug}`);
  }
}
