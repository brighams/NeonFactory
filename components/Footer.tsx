'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function Footer() {
  const lines = useSelector((state: RootState) => state.editor.lines);
  const isDrawing = useSelector((state: RootState) => state.editor.isDrawing);

  return (
    <footer className="h-full bg-darkPanel border-t border-gridLine flex items-center justify-between px-6 text-sm">
      <div className="flex gap-6">
        <span className="text-gray-400">
          Lines: <span className="text-neonCyan">{lines.length}</span>
        </span>
        <span className="text-gray-400">
          Status:{' '}
          <span className={isDrawing ? 'text-neonYellow' : 'text-neonGreen'}>
            {isDrawing ? 'Drawing...' : 'Ready'}
          </span>
        </span>
      </div>

      <div className="text-gray-500">
        Neon Factory v0.1.0 | Origin: (0, 0, 0)
      </div>
    </footer>
  );
}
