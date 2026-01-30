import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-darkBg p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-5xl font-bold text-neonCyan neon-glow">
          About Neon Factory
        </h1>

        <div className="space-y-4 text-gray-300">
          <p className="text-lg">
            Neon Factory is a retro-futuristic game asset editor designed for creating
            3D vector graphics and sound effects with a distinctive neon aesthetic.
          </p>

          <h2 className="text-2xl font-bold text-neonGreen mt-8">Features</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Vector graphics editor with WebGL rendering</li>
            <li>Noble gas inspired color palette</li>
            <li>Sound effect designer and editor (coming soon)</li>
            <li>AI-powered assistant for creative guidance</li>
            <li>Infinite canvas centered at origin (0, 0, 0)</li>
          </ul>

          <h2 className="text-2xl font-bold text-neonGreen mt-8">Technologies</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>TypeScript & React</li>
            <li>Next.js 15</li>
            <li>Three.js & React Three Fiber</li>
            <li>Redux Toolkit</li>
            <li>Tailwind CSS</li>
            <li>Vitest for testing</li>
          </ul>
        </div>

        <div className="pt-8">
          <Link
            href="/"
            className="inline-block px-6 py-3 border-2 border-neonCyan text-neonCyan hover:bg-neonCyan hover:text-darkBg transition-all neon-border"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
