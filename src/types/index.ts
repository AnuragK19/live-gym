// Asset Status Types
export type AssetStatus = 'active' | 'issue' | 'maintenance' | 'offline';

// Equipment Type Definition
export interface EquipmentType {
    id: string;
    name: string;
    category: 'cardio' | 'strength' | 'flexibility' | 'functional';
    icon: string;
    width: number;
    height: number;
    path: string;
    viewBox: string;
}

// Asset Coordinates (normalized 0-1)
export interface AssetCoords {
    x: number;      // 0-1 normalized X position
    y: number;      // 0-1 normalized Y position
    rotation: number; // 0-360 degrees
}

// Asset Metadata
export interface AssetMeta {
    name: string;
    zone: string;
    status: AssetStatus;
    lastService?: string;
    nextService?: string;
}

// Individual Asset on the Floor Plan
export interface Asset {
    id: string;
    type: string;           // Equipment type key (e.g., 'treadmill')
    coords: AssetCoords;
    meta: AssetMeta;
    linkedAssetId?: string; // Backend Asset ID (for future)
}

// Floor Plan Configuration
export interface FloorPlan {
    url: string;
    width: number;
    height: number;
}

// Complete Gym Floor Data
export interface GymFloorData {
    gymId: string;
    name: string;
    floorPlan: FloorPlan;
    assets: Asset[];
}

// Canvas State
export interface CanvasState {
    scale: number;
    position: { x: number; y: number };
    hoveredAssetId: string | null;
    selectedAssetId: string | null;
    isDragging: boolean;
}

// Tooltip Position
export interface TooltipPosition {
    x: number;
    y: number;
    asset: Asset;
}

// Context Menu Position
export interface ContextMenuPosition {
    x: number;
    y: number;
    asset: Asset;
}

// Status Color Map
export const STATUS_COLORS: Record<AssetStatus, string> = {
    active: '#22c55e',
    issue: '#ef4444',
    maintenance: '#f59e0b',
    offline: '#6b7280',
};

// Status Label Map
export const STATUS_LABELS: Record<AssetStatus, string> = {
    active: 'Active',
    issue: 'Issue Reported',
    maintenance: 'Under Maintenance',
    offline: 'Offline',
};
