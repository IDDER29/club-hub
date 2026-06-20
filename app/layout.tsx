import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter, Work_Sans } from 'next/font/google';
import './globals.css';

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

const work = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '900'],
  variable: '--font-work',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Club Hub',
  description:
    'A language club application featuring student hubs, event management, polling, and landing pages.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`scroll-smooth ${display.variable} ${body.variable} ${work.variable}`}
    >
      <head>
        {/* Material Symbols icon font (variable axes used by .material-symbols-outlined) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-stone-900 dark:text-stone-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
