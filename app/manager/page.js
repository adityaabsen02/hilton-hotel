import pool from '@/lib/db';
import { requireRole } from '@/lib/auth';
import Nav from '@/app/components/Nav';
import Banner from '@/app/components/Banner';

export const dynamic = 'force-dynamic';

const rp = (n) => 'Rp' + Number(n || 0).toLocaleString('id-ID');

export default async function ManagerPage() {
  const session = await requireRole('manager');

  const [[ringkas]] = await pool.query(
    `SELECT COUNT(*) AS total_booking,
            SUM(status IN ('dibooking','checkin')) AS aktif,
            SUM(status = 'batal') AS batal,
            COALESCE(SUM(CASE WHEN status <> 'batal' THEN total_harga END), 0) AS pendapatan
     FROM booking`
  );
  const [[kamarStat]] = await pool.query(
    `SELECT COUNT(*) AS total, SUM(status = 'terisi') AS terisi FROM kamar`
  );
  const [pertipe] = await pool.query(
    `SELECT t.nama_tipe, COUNT(b.id_booking) AS jumlah, COALESCE(SUM(b.total_harga), 0) AS pendapatan
     FROM tipe_kamar t
     LEFT JOIN kamar k ON k.id_tipe = t.id_tipe
     LEFT JOIN booking b ON b.id_kamar = k.id_kamar AND b.status <> 'batal'
     GROUP BY t.id_tipe ORDER BY pendapatan DESC`
  );
  const [terbaru] = await pool.query(
    `SELECT b.id_booking, ta.nama AS tamu, k.nomor_kamar, b.tgl_checkin, b.tgl_checkout, b.total_harga, b.status, u.nama AS petugas
     FROM booking b
     JOIN tamu ta ON ta.id_tamu = b.id_tamu
     JOIN kamar k ON k.id_kamar = b.id_kamar
     JOIN user u ON u.id_user = b.id_user
     ORDER BY b.id_booking DESC LIMIT 20`
  );

  const okupansi = kamarStat.total ? Math.round((kamarStat.terisi / kamarStat.total) * 100) : 0;

  return (
    <>
      <Nav session={session} />
      <Banner title="Dashboard Manager" subtitle="Ringkasan performa dan pendapatan hotel" img="pool" />
      <main className="with-banner">
        <div className="grid" style={{ marginBottom: 20 }}>
          <div className="stat">Total Booking<span>{ringkas.total_booking}</span></div>
          <div className="stat">Booking Aktif<span>{ringkas.aktif || 0}</span></div>
          <div className="stat">Pendapatan<span>{rp(ringkas.pendapatan)}</span></div>
          <div className="stat">Okupansi Kamar<span>{okupansi}%</span></div>
        </div>

        <div className="card">
          <h2>Pendapatan per Tipe Kamar</h2>
          <table>
            <thead><tr><th>Tipe</th><th>Jumlah Booking</th><th>Pendapatan</th></tr></thead>
            <tbody>
              {pertipe.map((t) => (
                <tr key={t.nama_tipe}><td>{t.nama_tipe}</td><td>{t.jumlah}</td><td>{rp(t.pendapatan)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>Booking Terbaru</h2>
          <table>
            <thead>
              <tr><th>#</th><th>Tamu</th><th>Kamar</th><th>Check-in</th><th>Check-out</th><th>Total</th><th>Status</th><th>Petugas</th></tr>
            </thead>
            <tbody>
              {terbaru.map((b) => (
                <tr key={b.id_booking}>
                  <td>{b.id_booking}</td><td>{b.tamu}</td><td>{b.nomor_kamar}</td>
                  <td>{b.tgl_checkin}</td><td>{b.tgl_checkout}</td>
                  <td>{rp(b.total_harga)}</td>
                  <td><span className={`badge ${b.status}`}>{b.status}</span></td>
                  <td>{b.petugas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
