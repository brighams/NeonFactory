import Link from 'next/link';

export default function WelcomePage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-radial from-darkPanel to-darkBg">
      <div className="text-center space-y-8 p-8">
        <h1 className="text-7xl font-bold text-neonGreen neon-glow">
          NEON FACTORY
        </h1>
        <p className="text-xl text-neonCyan">
          Retro 3D Vector Graphics & Sound Effect Editor
        </p>

        <nav className="flex flex-col gap-4 mt-12">
          <Link
            href="/editor"
            className="px-8 py-4 text-2xl border-2 border-neonGreen text-neonGreen hover:bg-neonGreen hover:text-darkBg transition-all neon-border"
          >
            Neon Vector Editor
          </Link>
          <Link
            href="/sound"
            className="px-8 py-4 text-2xl border-2 border-neonPurple text-neonPurple hover:bg-neonPurple hover:text-darkBg transition-all neon-border"
          >
            Sound Effect Editor
          </Link>
          <Link
            href="/about"
            className="px-8 py-4 text-2xl border-2 border-neonCyan text-neonCyan hover:bg-neonCyan hover:text-darkBg transition-all neon-border"
          >
            About
          </Link>
        </nav>
      </div>
    </div>
  );
}
