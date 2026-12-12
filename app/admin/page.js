import pool from '@/lib/db';
import { requireRole } from '@/lib/auth';
import Nav from '@/app/components/Nav';
import Banner from '@/app/components/Banner';
import { tambahUser, hapusUser, tambahKamar, ubahStatusKamar } from './actions';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await requireRole('admin');
  const [users] = await pool.query('SELECT id_user, nama, username, role FROM user ORDER BY id_user');
  const [tipe] = await pool.query('SELECT * FROM tipe_kamar');
  const [kamar] = await pool.query(
    'SELECT k.id_kamar, k.nomor_kamar, k.status, t.nama_tipe, t.harga_per_malam FROM kamar k JOIN tipe_kamar t ON t.id_tipe = k.id_tipe ORDER BY k.nomor_kamar'
  );

  return (
    <>
      <Nav session={session} />
      <Banner title="Panel Admin" subtitle="Kelola akun staf dan data kamar HILTON" img="meeting" />
      <main className="with-banner">
        <div className="card">
          <h2>Kelola User</h2>
          <form action={tambahUser}>
            <input name="nama" placeholder="Nama" required />
            <input name="username" placeholder="Username" required />
            <input name="password" type="password" placeholder="Password" required />
            <select name="role">
              <option value="resepsionis">resepsionis</option>
              <option value="manager">manager</option>
              <option value="admin">admin</option>
            </select>
            <button>Tambah</button>
          </form>
          <table>
            <thead><tr><th>Nama</th><th>Username</th><th>Role</th><th></th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id_user}>
                  <td>{u.nama}</td>
                  <td>{u.username}</td>
                  <td><span className={`badge ${u.role}`}>{u.role}</span></td>
                  <td>
                    {u.id_user !== session.id && (
                      <form action={hapusUser}>
                        <input type="hidden" name="id" value={u.id_user} />
                        <button className="danger">Hapus</button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>Kelola Kamar</h2>
          <form action={tambahKamar}>
            <input name="nomor_kamar" placeholder="No. kamar" required />
            <select name="id_tipe">
              {tipe.map((t) => (
                <option key={t.id_tipe} value={t.id_tipe}>
                  {t.nama_tipe} - Rp{t.harga_per_malam.toLocaleString('id-ID')}
                </option>
              ))}
            </select>
            <button>Tambah Kamar</button>
          </form>
          <table>
            <thead><tr><th>No.</th><th>Tipe</th><th>Harga/malam</th><th>Status</th></tr></thead>
            <tbody>
              {kamar.map((k) => (
                <tr key={k.id_kamar}>
                  <td>{k.nomor_kamar}</td>
                  <td>{k.nama_tipe}</td>
                  <td>Rp{k.harga_per_malam.toLocaleString('id-ID')}</td>
                  <td>
                    <form action={ubahStatusKamar}>
                      <input type="hidden" name="id" value={k.id_kamar} />
                      <select name="status" defaultValue={k.status}>
                        <option value="tersedia">tersedia</option>
                        <option value="terisi">terisi</option>
                        <option value="perawatan">perawatan</option>
                      </select>
                      <button>Simpan</button>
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
