import type {Metadata} from 'next';
import {Inter, JetBrains_Mono, Source_Serif_4} from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Reachable — Cold emails that get replies',
  description:
    'Signal-led outbound hero showcase watching buying signals, crafting AI first lines, and tracking replies.',
  openGraph: {
    title: 'Reachable — Cold emails that get replies',
    description:
      'Signal-led outbound hero showcase watching buying signals, crafting AI first lines, and tracking replies.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reachable — Cold emails that get replies',
    description:
      'Signal-led outbound hero showcase watching buying signals, crafting AI first lines, and tracking replies.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
