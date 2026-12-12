import crypto from 'crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const SECRET = process.env.SESSION_SECRET || 'dev-secret';

// Hashing password dengan MD5 (sesuai kebutuhan tugas)
export const md5 = (text) => crypto.createHash('md5').update(text).digest('hex');

function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verify(token) {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString());
  } catch {
    return null;
  }
}

export async function setSession(user) {
  const jar = await cookies();
  jar.set('session', sign({ id: user.id_user, nama: user.nama, role: user.role }), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8,
  });
}

export async function clearSession() {
  (await cookies()).delete('session');
}

export async function getSession() {
  const jar = await cookies();
  return verify(jar.get('session')?.value);
}

// Pembatas akses per role: kalau belum login / role salah -> redirect
export async function requireRole(...roles) {
  const s = await getSession();
  if (!s) redirect('/login');
  if (!roles.includes(s.role)) redirect('/' + s.role);
  return s;
}
