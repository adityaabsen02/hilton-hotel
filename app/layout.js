import './globals.css';

export const metadata = { title: 'HILTON - Hotel Booking System', description: 'Aplikasi pembookingan hotel HILTON' };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
