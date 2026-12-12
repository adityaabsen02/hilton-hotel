# HILTON - Aplikasi Booking Hotel (Next.js + MySQL)

Role: **admin**, **manager**, **resepsionis**. Password disimpan dengan hash **MD5**.

## Cara menjalankan
1. Import `schema.sql` ke MySQL (phpMyAdmin / `mysql -u root < schema.sql`).
2. Salin `.env.local.example` menjadi `.env.local`, sesuaikan isi DB.
3. `npm install`
4. `npm run dev` lalu buka http://localhost:3000

## Akun awal
| Role | Username | Password |
|---|---|---|
| Admin | admin | admin123 |
| Manager | manager | manager123 |
| Resepsionis | resepsionis | resepsionis123 |

## Hak akses
- **Admin**: kelola user (tambah/hapus) dan kamar (tambah, ubah status).
- **Resepsionis**: buat booking, check-in, check-out, batalkan booking.
- **Manager**: laporan (total booking, pendapatan, okupansi, per tipe kamar, booking terbaru).

## Catatan
MD5 dipakai karena diminta untuk tugas. Untuk aplikasi sungguhan, gunakan bcrypt/argon2 karena MD5 sudah tidak aman.

## Gambar
Semua gambar ada di `public/img/` (foto .jpg): hero (gedung), pool, restaurant, gym, meeting, room-deluxe, room-suite.
Semua slot foto sudah terisi. Untuk mengganti, timpa file JPG dengan nama yang sama di `public/img/`.

## Halaman
- `/` halaman depan publik (hero, fasilitas, tipe kamar, galeri)
- `/login` login staf, lalu diarahkan ke `/admin`, `/resepsionis`, atau `/manager` sesuai role

## Deploy ke Vercel
Vercel tidak bisa mengakses MySQL di laptop, jadi database harus online (contoh: TiDB Cloud, kompatibel MySQL).
1. Buat database cloud, jalankan isi `schema-cloud.sql` di SQL Editor-nya.
2. Di Vercel: Add New > Project > import repository GitHub ini.
3. Isi Environment Variables: `DB_HOST`, `DB_PORT` (4000 untuk TiDB), `DB_USER`, `DB_PASS`, `DB_NAME`, `DB_SSL=true`, `SESSION_SECRET` (teks acak panjang).
4. Klik Deploy.
