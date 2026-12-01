import prisma from '@/lib/prisma';
import { slugifyText } from '@/lib/contentLabels';

export async function generateUniqueSlug(
  model: 'portfolio' | 'article',
  baseInput: string,
  fallbackPrefix: string,
  excludeId?: number
): Promise<string> {
  const baseSlug = slugifyText(baseInput) || `${fallbackPrefix}-${excludeId || Date.now()}`;
  let candidate = baseSlug;
  let counter = 2;

  while (true) {
    const existing =
      model === 'portfolio'
        ? await prisma.portfolio.findUnique({ where: { slug: candidate }, select: { id: true } })
        : await prisma.article.findUnique({ where: { slug: candidate }, select: { id: true } });

    if (!existing || (excludeId !== undefined && existing.id === excludeId)) {
      return candidate;
    }
    candidate = `${baseSlug}-${counter}`;
    counter += 1;
  }
}
