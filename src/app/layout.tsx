import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@cypher-asi/zui/styles';
import './styles/globals.css';
import { Nav } from './_shared/Nav';
import { ThemeWrapper } from './_shared/ThemeWrapper';
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'WILDER WORLD',
  description: 'WILDER WORLD',
  icons: {
    icon: ['/favicon.ico', '/favicon.svg'],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <ThemeWrapper>
          <Nav />
          <main style={{ marginLeft: 'var(--sidebar-width)' }}>{children}</main>
        </ThemeWrapper>
      </body>
    </html>
  );
}
