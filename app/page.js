import Link from 'next/link';
import { redirect } from 'next/navigation';
import pool from '@/lib/db';
import { getSession } from '@/lib/auth';
import { bg, roomImg, hasPhoto } from '@/lib/img';

export const dynamic = 'force-dynamic';

const FASILITAS = [
  { nama: 'Infinity Pool', img: 'pool', desc: 'Kolam renang rooftop dengan pemandangan kota dan pencahayaan malam hari.' },
  { nama: 'Sky Restaurant', img: 'restaurant', desc: 'Menu internasional dan lokal dalam suasana hangat dengan city view.' },
  { nama: 'Wellness Spa', img: 'spa', desc: 'Pijat, aromaterapi, dan hot stone untuk melepas lelah setelah perjalanan.' },
  { nama: 'Fitness Center', img: 'gym', desc: 'Peralatan modern, buka 24 jam, lengkap dengan area free weight.' },
  { nama: 'Meeting Room', img: 'meeting', desc: 'Ruang rapat dengan layar besar, WiFi cepat, dan layanan catering.' },
];

const KAMAR_DEFAULT = [
  { nama_tipe: 'Standard', harga_per_malam: 350000, kapasitas: 2, fasilitas: 'AC, TV, WiFi' },
  { nama_tipe: 'Deluxe', harga_per_malam: 550000, kapasitas: 3, fasilitas: 'AC, TV, WiFi, Sarapan' },
  { nama_tipe: 'Suite', harga_per_malam: 950000, kapasitas: 4, fasilitas: 'AC, TV, WiFi, Sarapan, Bathtub' },
];

export default async function Home() {
  const s = await getSession();
  if (s) redirect('/' + s.role);

  // slot tanpa foto disembunyikan agar tidak muncul gambar kartun
  const fasilitas = FASILITAS.filter((f) => hasPhoto(f.img));
  const galeri = ['hero', 'pool', 'room-suite', 'restaurant', 'gym', 'meeting'].filter(hasPhoto);

  let kamar = KAMAR_DEFAULT;
  try {
    const [rows] = await pool.query('SELECT * FROM tipe_kamar ORDER BY harga_per_malam');
    if (rows.length) kamar = rows;
  } catch {
    /* database belum siap -> pakai data bawaan */
  }

  return (
    <>
      <header className="site-nav">
        <div className="brand">
          HILTON
          <small>HOTEL &amp; RESORT</small>
        </div>
        <nav className="site-links">
          <a href="#fasilitas">Fasilitas</a>
          <a href="#kamar">Kamar</a>
          <a href="#galeri">Galeri</a>
          <Link href="/login" className="btn">Login Staff</Link>
        </nav>
      </header>

      <section className="hero" style={bg('pool')}>
        <div className="hero-inner">
          <div className="hero-overlay">
            <span className="eyebrow">WELCOME TO THE FUTURE OF STAY</span>
            <h1>Menginap di <em>HILTON</em>,<br />nyaman, modern, tak terlupakan.</h1>
            <p>Kamar elegan, fasilitas lengkap, dan layanan 24 jam di jantung kota.</p>
            <div className="hero-cta">
              <a href="#kamar" className="btn">Lihat Kamar</a>
              <a href="#fasilitas" className="btn ghost">Jelajahi Fasilitas</a>
            </div>
          </div>
          <div className="hero-photo" style={bg('hero')} />
        </div>
      </section>

      <div className="strip">
        <div><b>120+</b><span>Kamar &amp; Suite</span></div>
        <div><b>24/7</b><span>Layanan Resepsionis</span></div>
        <div><b>{fasilitas.length}</b><span>Fasilitas Premium</span></div>
        <div><b>4.9</b><span>Rating Tamu</span></div>
      </div>

      <section id="fasilitas" className="section">
        <h2 className="section-title">Fasilitas</h2>
        <p className="section-sub">Semua yang Anda butuhkan, dalam satu tempat.</p>
        <div className="fac-grid">
          {fasilitas.map((f) => (
            <article key={f.nama} className="fac-card">
              <div className="fac-img" style={bg(f.img)} />
              <div className="fac-body">
                <h3>{f.nama}</h3>
                <p>{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="kamar" className="section">
        <h2 className="section-title">Tipe Kamar</h2>
        <p className="section-sub">Pilih kamar sesuai kebutuhan Anda.</p>
        <div className="room-grid">
          {kamar.map((k) => (
            <article key={k.nama_tipe} className="room-card">
              <div className="room-img" style={bg(roomImg(k.nama_tipe))}>
                <span className="price">Rp{Number(k.harga_per_malam).toLocaleString('id-ID')}<small>/malam</small></span>
              </div>
              <div className="room-body">
                <h3>{k.nama_tipe}</h3>
                <p className="muted">Maks. {k.kapasitas} tamu</p>
                <div className="chips">
                  {String(k.fasilitas || '').split(',').filter(Boolean).map((x) => (
                    <span key={x} className="chip">{x.trim()}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="section-sub" style={{ marginTop: 22 }}>
          Untuk reservasi, silakan hubungi resepsionis kami atau datang langsung ke lobby.
        </p>
      </section>

      <section id="galeri" className="section">
        <h2 className="section-title">Galeri</h2>
        <div className="gallery">
          {galeri.map((g, i) => (
            <div key={g} className={`g-item g${i}`} style={bg(g)} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="brand">HILTON</div>
        <p>Jl. PIK 2 No. 1 · Telp (+62) 877-6011-6241 · info@hilton-hotel</p>
        <p className="muted">© 2026 HILTON Hotel Booking System</p>
      </footer>
    </>
  );
}
