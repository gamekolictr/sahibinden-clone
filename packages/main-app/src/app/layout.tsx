import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sahibinden Clone - İlanlar & Satışlar',
  description: 'Emlak, otomobil satışı ve daha fazlası için güvenilir platformunuz',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
