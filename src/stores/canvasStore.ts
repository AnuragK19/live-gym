import { create } from 'zustand';

interface CanvasState {
    // Viewport state
    scale: number;
    position: { x: number; y: number };

    // Interaction state
    hoveredAssetId: string | null;
    selectedAssetId: string | null;
    isDragging: boolean;

    // Actions
    setScale: (scale: number) => void;
    zoomIn: () => void;
    zoomOut: () => void;
    resetZoom: () => void;
    setPosition: (position: { x: number; y: number }) => void;
    pan: (delta: { x: number; y: number }) => void;
    centerMap: (viewportWidth: number, viewportHeight: number, contentWidth: number, contentHeight: number) => void;
    setHoveredAssetId: (id: string | null) => void;
    setSelectedAssetId: (id: string | null) => void;
    setIsDragging: (isDragging: boolean) => void;
}

const MIN_SCALE = 0.2;
const MAX_SCALE = 3;
const ZOOM_STEP = 0.15;
const DEFAULT_SCALE = 0.8;

export const useCanvasStore = create<CanvasState>((set) => ({
    // Initial state
    scale: DEFAULT_SCALE,
    position: { x: 0, y: 0 },
    hoveredAssetId: null,
    selectedAssetId: null,
    isDragging: false,

    // Scale actions
    setScale: (scale) =>
        set({ scale: Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale)) }),

    zoomIn: () =>
        set((state) => ({
            scale: Math.min(MAX_SCALE, state.scale + ZOOM_STEP),
        })),

    zoomOut: () =>
        set((state) => ({
            scale: Math.max(MIN_SCALE, state.scale - ZOOM_STEP),
        })),

    resetZoom: () =>
        set({
            scale: 1,
            position: { x: 0, y: 0 },
        }),

    // Position actions
    setPosition: (position) => set({ position }),

    pan: (delta) =>
        set((state) => ({
            position: {
                x: state.position.x + delta.x,
                y: state.position.y + delta.y,
            },
        })),

    // Center the map in the viewport
    centerMap: (viewportWidth, viewportHeight, contentWidth, contentHeight) =>
        set((state) => {
            const scaledContentWidth = contentWidth * state.scale;
            const scaledContentHeight = contentHeight * state.scale;

            const x = (viewportWidth - scaledContentWidth) / 2;
            const y = (viewportHeight - scaledContentHeight) / 2;

            return { position: { x, y } };
        }),

    // Interaction actions
    setHoveredAssetId: (id) => set({ hoveredAssetId: id }),
    setSelectedAssetId: (id) => set({ selectedAssetId: id }),
    setIsDragging: (isDragging) => set({ isDragging }),
}));
