import pool from '@/lib/db';
import { requireRole } from '@/lib/auth';
import Nav from '@/app/components/Nav';
import Banner from '@/app/components/Banner';
import { bg, roomImg } from '@/lib/img';
import { buatBooking, ubahStatusBooking } from './actions';

export const dynamic = 'force-dynamic';

export default async function ResepsionisPage() {
  const session = await requireRole('resepsionis');
  const [kamar] = await pool.query(
    `SELECT k.id_kamar, k.nomor_kamar, t.nama_tipe, t.harga_per_malam
     FROM kamar k JOIN tipe_kamar t ON t.id_tipe = k.id_tipe
     WHERE k.status <> 'perawatan' ORDER BY k.nomor_kamar`
  );
  const [tipe] = await pool.query('SELECT * FROM tipe_kamar ORDER BY harga_per_malam');
  const [booking] = await pool.query(
    `SELECT b.id_booking, b.tgl_checkin, b.tgl_checkout, b.total_harga, b.status,
            ta.nama AS tamu, k.nomor_kamar
     FROM booking b
     JOIN tamu ta ON ta.id_tamu = b.id_tamu
     JOIN kamar k ON k.id_kamar = b.id_kamar
     ORDER BY b.id_booking DESC LIMIT 50`
  );

  return (
    <>
      <Nav session={session} />
      <Banner title="Front Desk" subtitle="Booking, check-in, dan check-out tamu" img="room-suite" />
      <main className="with-banner">
        <div className="type-grid">
          {tipe.map((t) => (
            <div key={t.id_tipe} className="type-card" style={bg(roomImg(t.nama_tipe))}>
              <div>
                <b>{t.nama_tipe}</b>
                <span>Rp{t.harga_per_malam.toLocaleString('id-ID')}/malam · maks {t.kapasitas} tamu</span>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <h2>Booking Baru</h2>
          <form action={buatBooking}>
            <input name="nama" placeholder="Nama tamu" required />
            <input name="no_identitas" placeholder="No. KTP/identitas" required />
            <input name="no_hp" placeholder="No. HP" />
            <input name="email" type="email" placeholder="Email" />
            <br />
            <select name="id_kamar" required>
              {kamar.map((k) => (
                <option key={k.id_kamar} value={k.id_kamar}>
                  {k.nomor_kamar} - {k.nama_tipe} (Rp{k.harga_per_malam.toLocaleString('id-ID')}/malam)
                </option>
              ))}
            </select>
            Check-in <input name="tgl_checkin" type="date" required />
            Check-out <input name="tgl_checkout" type="date" required />
            <button>Simpan Booking</button>
          </form>
        </div>

        <div className="card">
          <h2>Daftar Booking</h2>
          <table>
            <thead>
              <tr><th>#</th><th>Tamu</th><th>Kamar</th><th>Check-in</th><th>Check-out</th><th>Total</th><th>Status</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              {booking.map((b) => (
                <tr key={b.id_booking}>
                  <td>{b.id_booking}</td>
                  <td>{b.tamu}</td>
                  <td>{b.nomor_kamar}</td>
                  <td>{b.tgl_checkin}</td>
                  <td>{b.tgl_checkout}</td>
                  <td>Rp{b.total_harga.toLocaleString('id-ID')}</td>
                  <td><span className={`badge ${b.status}`}>{b.status}</span></td>
                  <td>
                    <form action={ubahStatusBooking}>
                      <input type="hidden" name="id" value={b.id_booking} />
                      {b.status === 'dibooking' && (
                        <>
                          <button name="aksi" value="checkin" className="alt">Check-in</button>{' '}
                          <button name="aksi" value="batal" className="danger">Batal</button>
                        </>
                      )}
                      {b.status === 'checkin' && <button name="aksi" value="checkout">Check-out</button>}
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
