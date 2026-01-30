'use client';

import dynamic from 'next/dynamic';
import Header from './Header';
import Footer from './Footer';
import ColorPalette from './ColorPalette';
import ChatInterface from './ChatInterface';

const VectorCanvas = dynamic(() => import('./VectorCanvas'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-darkBg flex items-center justify-center">
      <div className="text-neonGreen text-xl animate-pulse">Loading Canvas...</div>
    </div>
  ),
});

export default function EditorLayout() {
  return (
    <div className="h-screen w-screen flex flex-col">
      {/* Header - 10% */}
      <div className="h-[10vh]">
        <Header />
      </div>

      {/* Main Content - 80% */}
      <div className="h-[80vh] flex">
        {/* Left Sidebar - Color Palette - 15% */}
        <div className="w-[15%] border-r border-gridLine overflow-y-auto">
          <ColorPalette />
        </div>

        {/* Main Canvas - 65% */}
        <div className="w-[65%] relative">
          <VectorCanvas />
        </div>

        {/* Right Sidebar - Chat - 20% */}
        <div className="w-[20%] border-l border-gridLine">
          <ChatInterface />
        </div>
      </div>

      {/* Footer - 10% */}
      <div className="h-[10vh]">
        <Footer />
      </div>
    </div>
  );
}
