import { useAssetsStore } from '@/stores/assetsStore';
import { useUIStore } from '@/stores/uiStore';
import { STATUS_LABELS, type AssetStatus } from '@/types';
import { LayoutDashboard, Activity, AlertCircle, Wrench, WifiOff, X, PanelRightClose, Sun, Moon } from 'lucide-react';
import { ZoneFilters } from './ZoneFilters';

const STATUS_ICONS: Record<AssetStatus, React.ReactNode> = {
    active: <Activity size={14} />,
    issue: <AlertCircle size={14} />,
    maintenance: <Wrench size={14} />,
    offline: <WifiOff size={14} />,
};

export function LegendSidebar() {
    const gymData = useAssetsStore((state) => state.gymData);
    const getStatusCounts = useAssetsStore((state) => state.getStatusCounts);
    const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
    const toggleSidebar = useUIStore((state) => state.toggleSidebar);
    const theme = useUIStore((state) => state.theme);
    const toggleTheme = useUIStore((state) => state.toggleTheme);

    const statusCounts = getStatusCounts();
    const totalAssets = gymData.assets.length;

    if (!isSidebarOpen) {
        return (
            <button
                className="sidebar-toggle-btn glass-panel"
                onClick={toggleSidebar}
                title="Open sidebar"
            >
                <PanelRightClose size={20} />
            </button>
        );
    }

    return (
        <div className="floating-sidebar glass-panel">
            {/* Header with Close & Theme Toggle */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '8px',
                position: 'absolute',
                top: '12px',
                right: '12px',
            }}>
                {/* Theme Toggle */}
                <button
                    className="sidebar-close-btn"
                    onClick={toggleTheme}
                    title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    style={{ position: 'relative', top: 0, right: 0 }}
                >
                    {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                {/* Close Button */}
                <button
                    className="sidebar-close-btn"
                    onClick={toggleSidebar}
                    title="Close sidebar"
                    style={{ position: 'relative', top: 0, right: 0 }}
                >
                    <X size={16} />
                </button>
            </div>

            {/* Gym Info */}
            <div className="sidebar-section" style={{ paddingTop: '8px' }}>
                <div className="gym-info">
                    <div className="gym-logo">
                        <LayoutDashboard size={18} color="white" />
                    </div>
                    <div>
                        <h2 className="gym-title">{gymData.name}</h2>
                        <p className="gym-subtitle">{totalAssets} Equipment Items</p>
                    </div>
                </div>
            </div>

            {/* Status Legend */}
            <div className="sidebar-section">
                <div className="section-title">Equipment Status</div>
                {(Object.keys(STATUS_LABELS) as AssetStatus[]).map((status) => (
                    <div key={status} className="status-row">
                        <div className={`status-indicator ${status}`} />
                        <div className="status-info">
                            {STATUS_ICONS[status]}
                            <span>{STATUS_LABELS[status]}</span>
                        </div>
                        <span className="status-count">{statusCounts[status]}</span>
                    </div>
                ))}
            </div>

            {/* Zone Filters */}
            <div className="sidebar-section">
                <ZoneFilters />
            </div>

            {/* Health Score */}
            <div className="sidebar-section health-section">
                <div className="health-card">
                    <div className="health-label">Health Score</div>
                    <div className="health-value">
                        <span
                            className="health-percent"
                            style={{
                                color: statusCounts.issue > 2
                                    ? 'var(--status-maintenance)'
                                    : 'var(--status-active)'
                            }}
                        >
                            {Math.round((statusCounts.active / totalAssets) * 100)}%
                        </span>
                        <span className="health-text">Operational</span>
                    </div>

                    {/* Progress bar */}
                    <div className="health-bar">
                        <div
                            className="health-bar-segment active"
                            style={{ width: `${(statusCounts.active / totalAssets) * 100}%` }}
                        />
                        <div
                            className="health-bar-segment maintenance"
                            style={{ width: `${(statusCounts.maintenance / totalAssets) * 100}%` }}
                        />
                        <div
                            className="health-bar-segment issue"
                            style={{ width: `${(statusCounts.issue / totalAssets) * 100}%` }}
                        />
                        <div
                            className="health-bar-segment offline"
                            style={{ width: `${(statusCounts.offline / totalAssets) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
