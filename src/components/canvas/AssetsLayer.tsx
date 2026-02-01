import type { Asset } from '@/types';
import { useUIStore } from '@/stores/uiStore';
import { AssetShape } from './AssetShape';

interface AssetsLayerProps {
    assets: Asset[];
    floorPlanWidth: number;
    floorPlanHeight: number;
}

export function AssetsLayer({ assets, floorPlanWidth, floorPlanHeight }: AssetsLayerProps) {
    // Get zone visibility from UI store
    const visibleZones = useUIStore((state) => state.visibleZones);

    // Filter assets based on visible zones
    const filteredAssets = assets.filter((asset) =>
        visibleZones.has(asset.meta.zone)
    );

    return (
        <>
            {filteredAssets.map((asset) => (
                <AssetShape
                    key={asset.id}
                    asset={asset}
                    floorPlanWidth={floorPlanWidth}
                    floorPlanHeight={floorPlanHeight}
                />
            ))}
        </>
    );
}
