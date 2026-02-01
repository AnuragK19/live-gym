import { useAssetsStore } from '@/stores/assetsStore';
import { Dumbbell } from 'lucide-react';

export function Header() {
    const gymData = useAssetsStore((state) => state.gymData);
    const getStatusCounts = useAssetsStore((state) => state.getStatusCounts);

    const statusCounts = getStatusCounts();

    return (
        <header className="app-header">
            {/* Logo */}
            <div className="app-logo">
                <div className="app-logo-icon">
                    <Dumbbell size={20} color="white" />
                </div>
                <span className="app-logo-text">Live Gym</span>
                <span style={{
                    marginLeft: '16px',
                    padding: '4px 10px',
                    background: 'var(--bg-tertiary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '12px',
                    color: 'var(--text-secondary)'
                }}>
                    Digital Twin
                </span>
            </div>

            {/* Gym Name */}
            <div className="gym-name">
                {gymData.name}
            </div>

            {/* Status Summary */}
            <div className="stats-row">
                <div className="stat-item">
                    <div className="stat-dot active" />
                    <span className="stat-value">{statusCounts.active}</span>
                    <span className="stat-label">Active</span>
                </div>

                <div className="stat-item">
                    <div className="stat-dot issue" />
                    <span className="stat-value">{statusCounts.issue}</span>
                    <span className="stat-label">Issues</span>
                </div>

                <div className="stat-item">
                    <div className="stat-dot maintenance" />
                    <span className="stat-value">{statusCounts.maintenance}</span>
                    <span className="stat-label">Maintenance</span>
                </div>

                <div className="stat-item">
                    <div className="stat-dot offline" />
                    <span className="stat-value">{statusCounts.offline}</span>
                    <span className="stat-label">Offline</span>
                </div>
            </div>
        </header>
    );
}
