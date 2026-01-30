import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Neon Factory - Retro Vector Graphics Editor',
  description: 'A game asset editor for retro 3D vector graphics and sound effects',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-darkBg text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
