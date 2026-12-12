// Gambar diambil dari /public/img.
// Untuk mengganti dengan foto asli, cukup taruh file JPG dengan nama yang sama
// (contoh: public/img/hero.jpg). File .jpg otomatis tampil di atas ilustrasi .svg.
import fs from 'fs';
import path from 'path';

// true jika foto (.jpg) untuk slot ini sudah ada di public/img
export const hasPhoto = (name) => fs.existsSync(path.join(process.cwd(), 'public', 'img', `${name}.jpg`));

export const bg = (name) => ({
  backgroundImage: `url(/img/${name}.jpg), url(/img/${name}.svg)`,
});

export const roomImg = (namaTipe) => {
  const n = String(namaTipe || '').toLowerCase();
  const img = ['standard', 'deluxe', 'suite'].includes(n) ? `room-${n}` : 'room-standard';
  // belum ada foto untuk tipe ini -> pinjam foto deluxe sementara
  return hasPhoto(img) ? img : 'room-deluxe';
};
