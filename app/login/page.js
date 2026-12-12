'use client';

import Link from 'next/link';
import { useState, useActionState } from 'react';
import { login } from './actions';

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, null);
  const [show, setShow] = useState(false);

  return (
    <div className="lg">
      <div className="lg-visual-wrap">
        <aside className="lg-visual" style={{ backgroundImage: 'url(/img/hero.jpg)' }}>
          <div className="lg-visual-top">HILTON</div>
          <div className="lg-visual-bottom">
            <span className="lg-pill">HOTEL &amp; RESORT</span>
            <h2>Kelola hotel dengan lebih mudah dan cepat.</h2>
            <p>Booking, check-in, check-out, dan laporan dalam satu sistem terpadu.</p>
            <div className="lg-chips">
              <span>Booking</span>
              <span>Check-in / out</span>
              <span>Laporan</span>
            </div>
          </div>
        </aside>
      </div>

      <main className="lg-form-wrap">
        <div className="lg-form">
          <div className="lg-brand">HILTON</div>
          <h1>Selamat datang kembali</h1>
          <p className="lg-sub">Masuk dengan akun staf untuk mengelola booking dan operasional hotel.</p>

          {state?.error && <div className="err">{state.error}</div>}

          <form action={formAction}>
            <label htmlFor="username">Username</label>
            <div className="lg-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <input id="username" name="username" placeholder="Masukkan username" required autoComplete="username" />
            </div>

            <label htmlFor="password">Password</label>
            <div className="lg-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <input
                id="password"
                name="password"
                type={show ? 'text' : 'password'}
                placeholder="Masukkan password"
                required
                autoComplete="current-password"
              />
              <button type="button" className="lg-toggle" onClick={() => setShow((v) => !v)}>
                {show ? 'Sembunyikan' : 'Tampilkan'}
              </button>
            </div>

            <button className="lg-submit" disabled={pending}>
              {pending ? 'Memproses...' : 'Masuk'}
              {!pending && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <Link href="/" className="lg-back">← Kembali ke beranda</Link>
          <p className="lg-foot">© 2026 HILTON Hotel Booking System</p>
        </div>
      </main>
    </div>
  );
}
