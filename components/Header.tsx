'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="h-full bg-darkPanel border-b border-gridLine flex items-center justify-between px-6">
      <Link href="/" className="text-2xl font-bold text-neonGreen neon-glow">
        NEON FACTORY
      </Link>

      <nav className="flex gap-6">
        <Link
          href="/editor"
          className={`px-4 py-2 transition-all ${
            pathname === '/editor'
              ? 'text-neonGreen border-b-2 border-neonGreen'
              : 'text-gray-400 hover:text-neonGreen'
          }`}
        >
          Vector Editor
        </Link>
        <Link
          href="/sound"
          className={`px-4 py-2 transition-all ${
            pathname === '/sound'
              ? 'text-neonPurple border-b-2 border-neonPurple'
              : 'text-gray-400 hover:text-neonPurple'
          }`}
        >
          Sound Editor
        </Link>
        <Link
          href="/about"
          className={`px-4 py-2 transition-all ${
            pathname === '/about'
              ? 'text-neonCyan border-b-2 border-neonCyan'
              : 'text-gray-400 hover:text-neonCyan'
          }`}
        >
          About
        </Link>
      </nav>
    </header>
  );
}
