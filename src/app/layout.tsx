import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <nav style={{ display: 'flex', gap: '10px', padding: '20px', borderBottom: '1px solid #ccc' }}>
          <Link href="/">Головна</Link>
          <Link href="/about">Про нас</Link>
          <Link href="/blog">Блог</Link>
        </nav>
        <main style={{ padding: '20px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}