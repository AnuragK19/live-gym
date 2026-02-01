import { create } from 'zustand';
import type { GymFloorData, Asset, AssetStatus } from '@/types';
import { DEMO_GYM_DATA } from '@/data/staticGymData';

interface AssetsState {
    // Data
    gymData: GymFloorData;

    // Computed
    getAssetById: (id: string) => Asset | undefined;
    getAssetsByStatus: (status: AssetStatus) => Asset[];
    getStatusCounts: () => Record<AssetStatus, number>;

    // Actions
    updateAssetStatus: (id: string, status: AssetStatus) => void;
    setGymData: (data: GymFloorData) => void;
}

export const useAssetsStore = create<AssetsState>((set, get) => ({
    // Initial data from static source
    gymData: DEMO_GYM_DATA,

    // Get asset by ID
    getAssetById: (id: string) => {
        return get().gymData.assets.find((asset) => asset.id === id);
    },

    // Get assets filtered by status
    getAssetsByStatus: (status: AssetStatus) => {
        return get().gymData.assets.filter((asset) => asset.meta.status === status);
    },

    // Get count of assets per status
    getStatusCounts: () => {
        const assets = get().gymData.assets;
        return assets.reduce(
            (acc, asset) => {
                acc[asset.meta.status] = (acc[asset.meta.status] || 0) + 1;
                return acc;
            },
            { active: 0, issue: 0, maintenance: 0, offline: 0 } as Record<AssetStatus, number>
        );
    },

    // Update asset status
    updateAssetStatus: (id: string, status: AssetStatus) =>
        set((state) => ({
            gymData: {
                ...state.gymData,
                assets: state.gymData.assets.map((asset) =>
                    asset.id === id
                        ? { ...asset, meta: { ...asset.meta, status } }
                        : asset
                ),
            },
        })),

    // Replace entire gym data
    setGymData: (data: GymFloorData) => set({ gymData: data }),
}));
