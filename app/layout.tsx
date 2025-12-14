import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'رفيقي - Rafeeqi | Safe AI Companion for Kids',
  description: 'A safe, kid-friendly AI chatbot with Islamic values and parental controls',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'رفيقي - Rafeeqi',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'رفيقي - Rafeeqi',
    title: 'Rafeeqi - Safe AI Companion for Kids',
    description: 'A safe, kid-friendly AI chatbot with Islamic values',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-hand">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
