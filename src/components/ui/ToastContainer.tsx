import { useToastStore } from '@/stores/toastStore';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ToastContainer() {
    const toasts = useToastStore((state) => state.toasts);
    const removeToast = useToastStore((state) => state.removeToast);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            pointerEvents: 'none', // Allow clicking through the container area
        }}>
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    onClick={() => removeToast(toast.id)}
                    style={{
                        pointerEvents: 'auto', // Re-enable pointer events for toasts
                        minWidth: '300px',
                        padding: '12px 16px',
                        background: 'rgba(18, 18, 26, 0.95)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        cursor: 'pointer',
                        animation: 'slide-in 0.3s ease',
                        borderLeft: `4px solid ${getToastColor(toast.type)}`,
                    }}
                >
                    <div style={{ color: getToastColor(toast.type), marginTop: '2px' }}>
                        {getToastIcon(toast.type)}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: 500 }}>
                            {toast.message}
                        </div>
                    </div>
                    <button
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'rgba(255,255,255,0.4)',
                            cursor: 'pointer',
                            padding: 0,
                        }}
                    >
                        <X size={16} />
                    </button>
                </div>
            ))}
            <style>{`
                @keyframes slide-in {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
}

function getToastColor(type: string) {
    switch (type) {
        case 'success': return '#22c55e';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        default: return '#3b82f6';
    }
}

function getToastIcon(type: string) {
    switch (type) {
        case 'success': return <CheckCircle size={18} />;
        case 'error': return <AlertCircle size={18} />;
        case 'warning': return <AlertTriangle size={18} />;
        default: return <Info size={18} />;
    }
}
