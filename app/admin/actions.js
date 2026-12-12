'use server';

import { revalidatePath } from 'next/cache';
import pool from '@/lib/db';
import { md5, requireRole } from '@/lib/auth';

export async function tambahUser(formData) {
  await requireRole('admin');
  const role = String(formData.get('role'));
  if (!['admin', 'manager', 'resepsionis'].includes(role)) return;
  await pool.query(
    'INSERT INTO user (nama, username, password, role) VALUES (?, ?, ?, ?)',
    [formData.get('nama'), formData.get('username'), md5(String(formData.get('password'))), role]
  );
  revalidatePath('/admin');
}

export async function hapusUser(formData) {
  const s = await requireRole('admin');
  const id = Number(formData.get('id'));
  if (id === s.id) return; // tidak boleh hapus diri sendiri
  try {
    await pool.query('DELETE FROM user WHERE id_user = ?', [id]);
  } catch {
    /* user sudah punya booking -> tidak bisa dihapus */
  }
  revalidatePath('/admin');
}

export async function tambahKamar(formData) {
  await requireRole('admin');
  await pool.query('INSERT INTO kamar (nomor_kamar, id_tipe) VALUES (?, ?)', [
    formData.get('nomor_kamar'),
    Number(formData.get('id_tipe')),
  ]);
  revalidatePath('/admin');
}

export async function ubahStatusKamar(formData) {
  await requireRole('admin');
  const status = String(formData.get('status'));
  if (!['tersedia', 'terisi', 'perawatan'].includes(status)) return;
  await pool.query('UPDATE kamar SET status = ? WHERE id_kamar = ?', [status, Number(formData.get('id'))]);
  revalidatePath('/admin');
}
