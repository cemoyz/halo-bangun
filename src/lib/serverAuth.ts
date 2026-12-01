import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { verifyToken, COOKIE_NAME, TokenPayload } from '@/lib/auth';

export async function getSessionUser(): Promise<TokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return await verifyToken(token);
}

export async function requireOwnerSession(): Promise<
  { user: TokenPayload; error?: never } | { user?: never; error: NextResponse }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      error: NextResponse.json(
        { success: false, error: 'Tidak terautentikasi. Silakan login terlebih dahulu.' },
        { status: 401 }
      ),
    };
  }
  if (user.role !== 'OWNER') {
    return {
      error: NextResponse.json(
        { success: false, error: 'Akses ditolak: Fitur ini hanya untuk Direktur / Owner.' },
        { status: 403 }
      ),
    };
  }
  return { user };
}
