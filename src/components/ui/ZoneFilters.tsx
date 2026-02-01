import { useUIStore } from '@/stores/uiStore';
import { useAssetsStore } from '@/stores/assetsStore';
import { MapPin, Eye, EyeOff } from 'lucide-react';

/**
 * ZoneFilters Component
 * Toggle buttons for showing/hiding specific gym zones on the canvas
 */
export function ZoneFilters() {
    const visibleZones = useUIStore((state) => state.visibleZones);
    const toggleZone = useUIStore((state) => state.toggleZone);
    const gymData = useAssetsStore((state) => state.gymData);

    // Get unique zones from assets
    const zones = [...new Set(gymData.assets.map((a) => a.meta.zone))];

    // Get count of assets per zone
    const getZoneCount = (zone: string) =>
        gymData.assets.filter((a) => a.meta.zone === zone).length;

    return (
        <div className="zone-filters">
            <div className="zone-filters-header">
                <MapPin size={14} />
                <span>Zone Filters</span>
            </div>
            <div className="zone-filters-list">
                {zones.map((zone) => {
                    const isVisible = visibleZones.has(zone);
                    const count = getZoneCount(zone);

                    return (
                        <button
                            key={zone}
                            className={`zone-filter-btn ${isVisible ? 'active' : ''}`}
                            onClick={() => toggleZone(zone)}
                            title={`${isVisible ? 'Hide' : 'Show'} ${zone}`}
                        >
                            {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
                            <span className="zone-name">{zone}</span>
                            <span className="zone-count">{count}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
