import type { Metadata, Viewport } from 'next';
import { Caveat, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-signature',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Nerium — Full-Stack Developer & Cybersecurity Builder',
  description:
    'Interactive Developer CV & Portfolio of Nerium: Offline-first Flutter & Android apps, Next.js web applications, VS Code extensions, and cryptographic LAN sync systems.'
};

export const viewport: Viewport = {
  themeColor: '#090C12',
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="font-sans bg-canvas text-ink selection:bg-accent/30 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
