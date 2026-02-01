import { useUIStore } from '@/stores/uiStore';
import { STATUS_LABELS } from '@/types';
import { getEquipmentType } from '@/assets/equipment';

export function StatusTooltip() {
    const tooltip = useUIStore((state) => state.tooltip);

    if (!tooltip) return null;

    const { asset, screenX, screenY } = tooltip;
    const equipmentType = getEquipmentType(asset.type);
    const statusLabel = STATUS_LABELS[asset.meta.status];

    // Format dates
    const formatDate = (dateStr?: string) => {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    // Position tooltip (prevent going off-screen)
    const style: React.CSSProperties = {
        left: Math.min(screenX, window.innerWidth - 250),
        top: Math.min(screenY, window.innerHeight - 200),
    };

    return (
        <div className="tooltip-card" style={style}>
            <div className="tooltip-header">
                <div className="tooltip-icon">
                    {equipmentType?.icon || '🏋️'}
                </div>
                <div>
                    <div className="tooltip-title">{asset.meta.name}</div>
                    <div className="tooltip-type">{equipmentType?.name || asset.type}</div>
                </div>
            </div>

            <div className={`tooltip-status ${asset.meta.status}`}>
                <span className={`legend-dot ${asset.meta.status}`} style={{ width: 8, height: 8 }}></span>
                {statusLabel}
            </div>

            <div className="tooltip-meta">
                <div className="tooltip-meta-item">
                    <span className="tooltip-meta-label">ID</span>
                    <span className="tooltip-meta-value">{asset.id}</span>
                </div>
                <div className="tooltip-meta-item">
                    <span className="tooltip-meta-label">Zone</span>
                    <span className="tooltip-meta-value">{asset.meta.zone}</span>
                </div>
                <div className="tooltip-meta-item">
                    <span className="tooltip-meta-label">Last Service</span>
                    <span className="tooltip-meta-value">{formatDate(asset.meta.lastService)}</span>
                </div>
                <div className="tooltip-meta-item">
                    <span className="tooltip-meta-label">Next Service</span>
                    <span className="tooltip-meta-value">{formatDate(asset.meta.nextService)}</span>
                </div>
            </div>
        </div>
    );
}
