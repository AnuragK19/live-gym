import { useCallback } from 'react';
import { Eye, ClipboardList, AlertTriangle, Wrench, X } from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';
import { useAssetsStore } from '@/stores/assetsStore';
import { getEquipmentType } from '@/assets/equipment';
import type { AssetStatus } from '@/types';

import { useToastStore } from '@/stores/toastStore';

export function AssetContextMenu() {
    const contextMenu = useUIStore((state) => state.contextMenu);
    const hideContextMenu = useUIStore((state) => state.hideContextMenu);
    const updateAssetStatus = useAssetsStore((state) => state.updateAssetStatus);
    const addToast = useToastStore((state) => state.addToast);

    // ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS
    // Define handlers first, then check if menu should render

    const handleViewDetails = useCallback(() => {
        if (!contextMenu) return;
        addToast(`Viewing details for ${contextMenu.asset.meta.name}`, 'info');
        hideContextMenu();
    }, [contextMenu, hideContextMenu, addToast]);

    const handleViewHistory = useCallback(() => {
        if (!contextMenu) return;
        addToast(`Maintenance history for ${contextMenu.asset.meta.name} loaded`, 'info');
        hideContextMenu();
    }, [contextMenu, hideContextMenu, addToast]);

    const handleCreateWorkOrder = useCallback(() => {
        if (!contextMenu) return;
        addToast(`Work Order created for ${contextMenu.asset.meta.name}`, 'success');
        hideContextMenu();
    }, [contextMenu, hideContextMenu, addToast]);

    const handleFlagStatus = useCallback((status: AssetStatus) => {
        if (!contextMenu) return;
        updateAssetStatus(contextMenu.asset.id, status);
        addToast(`Status updated to ${status.toUpperCase()}`, 'success');
        hideContextMenu();
    }, [contextMenu, updateAssetStatus, hideContextMenu, addToast]);

    const handleClose = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        hideContextMenu();
    }, [hideContextMenu]);

    // NOW we can do conditional return
    if (!contextMenu) return null;

    const { asset, screenX, screenY } = contextMenu;
    const equipmentType = getEquipmentType(asset.type);

    // Position menu (prevent going off-screen)
    const style: React.CSSProperties = {
        left: Math.min(screenX, window.innerWidth - 200),
        top: Math.min(screenY, window.innerHeight - 280),
    };

    return (
        <div
            className="context-menu"
            style={style}
            onClick={(e) => e.stopPropagation()}
        >
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                borderBottom: '1px solid var(--border-color)',
                marginBottom: '6px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '16px' }}>{equipmentType?.icon || '🏋️'}</span>
                    <span style={{ fontWeight: 600, fontSize: '13px' }}>{asset.meta.name}</span>
                </div>
                <button
                    onClick={handleClose}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <X size={14} />
                </button>
            </div>

            {/* Actions */}
            <button className="context-menu-item" onClick={handleViewDetails}>
                <Eye size={16} />
                View Details
            </button>

            <button className="context-menu-item" onClick={handleViewHistory}>
                <ClipboardList size={16} />
                Maintenance History
            </button>

            <button className="context-menu-item" onClick={handleCreateWorkOrder}>
                <Wrench size={16} />
                Create Work Order
            </button>

            <div className="context-menu-divider" />

            {/* Status Actions */}
            <div style={{
                padding: '4px 12px 8px',
                fontSize: '11px',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
            }}>
                Quick Status
            </div>

            {asset.meta.status !== 'active' && (
                <button
                    className="context-menu-item"
                    onClick={() => handleFlagStatus('active')}
                    style={{ color: 'var(--status-active)' }}
                >
                    <div
                        className="legend-dot active"
                        style={{ width: 10, height: 10 }}
                    />
                    Mark as Active
                </button>
            )}

            {asset.meta.status !== 'issue' && (
                <button
                    className="context-menu-item danger"
                    onClick={() => handleFlagStatus('issue')}
                >
                    <AlertTriangle size={16} />
                    Flag as Issue
                </button>
            )}

            {asset.meta.status !== 'maintenance' && (
                <button
                    className="context-menu-item"
                    onClick={() => handleFlagStatus('maintenance')}
                    style={{ color: 'var(--status-maintenance)' }}
                >
                    <Wrench size={16} />
                    Under Maintenance
                </button>
            )}

            {asset.meta.status !== 'offline' && (
                <button
                    className="context-menu-item"
                    onClick={() => handleFlagStatus('offline')}
                    style={{ color: 'var(--status-offline)' }}
                >
                    <div
                        className="legend-dot offline"
                        style={{ width: 10, height: 10 }}
                    />
                    Mark as Offline
                </button>
            )}
        </div>
    );
}
