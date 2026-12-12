'use server';

import { revalidatePath } from 'next/cache';
import pool from '@/lib/db';
import { requireRole } from '@/lib/auth';

export async function buatBooking(formData) {
  const s = await requireRole('resepsionis');
  const idKamar = Number(formData.get('id_kamar'));
  const cin = String(formData.get('tgl_checkin'));
  const cout = String(formData.get('tgl_checkout'));

  const malam = Math.round((new Date(cout) - new Date(cin)) / 86400000);
  if (!(malam > 0)) return;

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Cek bentrok jadwal pada kamar yang sama
    const [bentrok] = await conn.query(
      `SELECT 1 FROM booking WHERE id_kamar = ? AND status IN ('dibooking','checkin')
       AND tgl_checkin < ? AND tgl_checkout > ? FOR UPDATE`,
      [idKamar, cout, cin]
    );
    if (bentrok.length) {
      await conn.rollback();
      return;
    }

    const [[kamar]] = await conn.query(
      'SELECT t.harga_per_malam FROM kamar k JOIN tipe_kamar t ON t.id_tipe = k.id_tipe WHERE k.id_kamar = ? AND k.status <> ?',
      [idKamar, 'perawatan']
    );
    if (!kamar) {
      await conn.rollback();
      return;
    }

    const [tamu] = await conn.query(
      'INSERT INTO tamu (nama, no_identitas, no_hp, email) VALUES (?, ?, ?, ?)',
      [formData.get('nama'), formData.get('no_identitas'), formData.get('no_hp'), formData.get('email')]
    );
    await conn.query(
      `INSERT INTO booking (id_tamu, id_kamar, id_user, tgl_checkin, tgl_checkout, total_harga)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [tamu.insertId, idKamar, s.id, cin, cout, kamar.harga_per_malam * malam]
    );
    await conn.commit();
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
  revalidatePath('/resepsionis');
}

export async function ubahStatusBooking(formData) {
  await requireRole('resepsionis');
  const id = Number(formData.get('id'));
  const aksi = String(formData.get('aksi'));
  const map = { checkin: 'checkin', checkout: 'checkout', batal: 'batal' };
  if (!map[aksi]) return;

  const [[b]] = await pool.query('SELECT id_kamar FROM booking WHERE id_booking = ?', [id]);
  if (!b) return;

  await pool.query('UPDATE booking SET status = ? WHERE id_booking = ?', [map[aksi], id]);
  if (aksi === 'checkin') await pool.query("UPDATE kamar SET status = 'terisi' WHERE id_kamar = ?", [b.id_kamar]);
  if (aksi === 'checkout' || aksi === 'batal')
    await pool.query("UPDATE kamar SET status = 'tersedia' WHERE id_kamar = ? AND status = 'terisi'", [b.id_kamar]);
  revalidatePath('/resepsionis');
}
