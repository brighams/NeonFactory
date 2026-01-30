import Link from 'next/link';

export default function SoundEditorPage() {
  return (
    <div className="min-h-screen bg-darkBg flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-neonPurple neon-glow">
          Sound Effect Editor
        </h1>
        <p className="text-xl text-gray-400">Coming Soon</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 border-2 border-neonPurple text-neonPurple hover:bg-neonPurple hover:text-darkBg transition-all neon-border"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
