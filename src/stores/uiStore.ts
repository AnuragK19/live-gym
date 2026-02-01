import { create } from 'zustand';
import type { Asset } from '@/types';

interface TooltipState {
    asset: Asset;
    screenX: number;
    screenY: number;
}

interface ContextMenuState {
    asset: Asset;
    screenX: number;
    screenY: number;
}

// Default zones - all visible initially
const DEFAULT_ZONES = new Set(['Cardio Zone', 'Free Weights', 'Strength Zone']);

type Theme = 'dark' | 'light';

interface UIState {
    // Theme
    theme: Theme;
    toggleTheme: () => void;

    // Tooltip
    tooltip: TooltipState | null;
    showTooltip: (asset: Asset, screenX: number, screenY: number) => void;
    hideTooltip: () => void;

    // Context Menu
    contextMenu: ContextMenuState | null;
    showContextMenu: (asset: Asset, screenX: number, screenY: number) => void;
    hideContextMenu: () => void;

    // Sidebar
    isSidebarOpen: boolean;
    toggleSidebar: () => void;

    // Zone Filters
    visibleZones: Set<string>;
    toggleZone: (zone: string) => void;
    isZoneVisible: (zone: string) => boolean;
    resetZones: () => void;
}

export const useUIStore = create<UIState>((set, get) => ({
    // Theme state
    theme: 'light',
    toggleTheme: () => set((state) => {
        const newTheme = state.theme === 'dark' ? 'light' : 'dark';
        // Apply theme class to document
        document.documentElement.classList.remove('dark-theme', 'light-theme');
        document.documentElement.classList.add(`${newTheme}-theme`);
        return { theme: newTheme };
    }),

    // Tooltip state
    tooltip: null,
    showTooltip: (asset, screenX, screenY) =>
        set({ tooltip: { asset, screenX, screenY } }),
    hideTooltip: () => set({ tooltip: null }),

    // Context menu state
    contextMenu: null,
    showContextMenu: (asset, screenX, screenY) =>
        set({ contextMenu: { asset, screenX, screenY }, tooltip: null }),
    hideContextMenu: () => set({ contextMenu: null }),

    // Sidebar state
    isSidebarOpen: true,
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

    // Zone filter state
    visibleZones: new Set(DEFAULT_ZONES),

    toggleZone: (zone: string) => set((state) => {
        const newZones = new Set(state.visibleZones);
        if (newZones.has(zone)) {
            newZones.delete(zone);
        } else {
            newZones.add(zone);
        }
        return { visibleZones: newZones };
    }),

    isZoneVisible: (zone: string) => get().visibleZones.has(zone),

    resetZones: () => set({ visibleZones: new Set(DEFAULT_ZONES) }),
}));
