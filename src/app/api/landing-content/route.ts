import { NextResponse } from 'next/server';
import { getCachedLandingContent } from '@/lib/publicQueries';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const contents = await getCachedLandingContent();
    return NextResponse.json(
      { success: true, data: contents },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } }
    );
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
