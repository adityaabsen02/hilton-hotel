'use server';

import { redirect } from 'next/navigation';
import pool from '@/lib/db';
import { md5, setSession, clearSession } from '@/lib/auth';

export async function login(prev, formData) {
  const username = String(formData.get('username') || '').trim();
  const password = String(formData.get('password') || '');

  // Password di-hash MD5 lalu dibandingkan dengan hash di database
  const [rows] = await pool.query(
    'SELECT id_user, nama, role FROM user WHERE username = ? AND password = ?',
    [username, md5(password)]
  );
  if (rows.length === 0) return { error: 'Username atau password salah' };

  await setSession(rows[0]);
  redirect('/' + rows[0].role);
}

export async function logout() {
  await clearSession();
  redirect('/login');
}
