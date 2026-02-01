import { useState, useEffect, useCallback } from 'react';
import { CanvasContainer } from '@/components/canvas/CanvasContainer';
import { StatusTooltip } from '@/components/monitor/StatusTooltip';
import { AssetContextMenu } from '@/components/monitor/AssetContextMenu';
import { Toolbar } from '@/components/ui/Toolbar';
import { LegendSidebar } from '@/components/ui/LegendSidebar';
import { Header } from '@/components/ui/Header';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { useUIStore } from '@/stores/uiStore';
import './index.css';

function App() {
  // Track viewport size for canvas - now full width since sidebar is floating
  const [dimensions, setDimensions] = useState(() => {
    const isMobile = window.innerWidth <= 768;
    const headerHeight = isMobile ? 56 : 60;
    return {
      width: window.innerWidth,
      height: window.innerHeight - headerHeight,
    };
  });

  // Sync theme
  const theme = useUIStore((state) => state.theme);
  useEffect(() => {
    document.documentElement.classList.remove('dark-theme', 'light-theme');
    document.documentElement.classList.add(`${theme}-theme`);
  }, [theme]);

  // Handle window resize
  const handleResize = useCallback(() => {
    const isMobile = window.innerWidth <= 768;
    const headerHeight = isMobile ? 56 : 60;
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight - headerHeight,
    });
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  const isMobile = dimensions.width <= 768;
  const headerHeight = isMobile ? 56 : 60;

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <div
        style={{
          position: 'relative',
          height: `calc(100vh - ${headerHeight}px)`,
          marginTop: `${headerHeight}px`,
        }}
      >
        {/* Canvas Area - Full Width */}
        <div
          className="canvas-container"
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
          }}
        >
          <CanvasContainer
            width={dimensions.width}
            height={dimensions.height}
          />

          {/* Overlays */}
          <StatusTooltip />
          <AssetContextMenu />
          <Toolbar />
        </div>

        {/* Floating Sidebar - positioned via CSS */}
        <LegendSidebar />

        {/* Toast Notifications */}
        <ToastContainer />
      </div>
    </div>
  );
}

export default App;
