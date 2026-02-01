import { ZoomIn, ZoomOut, Maximize2, Move } from 'lucide-react';
import { useCanvasStore } from '@/stores/canvasStore';

export function Toolbar() {
    const { scale, zoomIn, zoomOut, resetZoom } = useCanvasStore();

    // Format zoom percentage
    const zoomPercent = Math.round(scale * 100);

    return (
        <div className="toolbar">
            <button
                className="toolbar-btn"
                onClick={zoomOut}
                title="Zoom Out"
                disabled={scale <= 0.2}
            >
                <ZoomOut size={20} />
            </button>

            <div className="zoom-display">
                {zoomPercent}%
            </div>

            <button
                className="toolbar-btn"
                onClick={zoomIn}
                title="Zoom In"
                disabled={scale >= 3}
            >
                <ZoomIn size={20} />
            </button>

            <div className="toolbar-divider" />

            <button
                className="toolbar-btn"
                onClick={resetZoom}
                title="Reset View"
            >
                <Maximize2 size={20} />
            </button>

            <div className="toolbar-divider" />

            <div
                className="toolbar-btn"
                style={{ cursor: 'default', color: 'var(--text-muted)' }}
                title="Click and drag to pan"
            >
                <Move size={18} />
            </div>
        </div>
    );
}
