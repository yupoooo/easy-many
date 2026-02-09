import React from 'react';

interface ActionButtonProps {
    icon: string;
    label: string;
    gradientFrom: string;
    gradientTo: string;
    shadowColor: string;
    onClick: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon, label, gradientFrom, gradientTo, shadowColor, onClick }) => {
    return (
        <button 
            onClick={onClick}
            className="iso-btn flex flex-col items-center gap-3 group w-full"
        >
            <div 
                className={`iso-face relative w-16 h-16 rounded-2xl border-t border-white/30 flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300 z-10`}
                style={{
                    background: `linear-gradient(to bottom right, ${gradientFrom}, ${gradientTo})`,
                    boxShadow: `0 10px 20px ${shadowColor}, 0 6px 6px rgba(0,0,0,0.2)`
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-2xl pointer-events-none"></div>
                <span
                    className="material-symbols-outlined text-white drop-shadow-md"
                    style={{ fontSize: "32px" }}
                >
                    {icon}
                </span>
            </div>
            <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors tracking-wide">
                {label}
            </span>
        </button>
    );
}

interface ActionGridProps {
    onAction: (actionType: string) => void;
}

const ActionGrid: React.FC<ActionGridProps> = ({ onAction }) => {
    const actions = [
        { 
            id: 'send',
            icon: "send", 
            label: "Send", 
            from: "#3b82f6", 
            to: "#1d4ed8", 
            shadow: "rgba(37,99,235,0.4)" 
        },
        { 
            id: 'receive',
            icon: "qr_code_scanner", 
            label: "Receive", 
            from: "#10b981", 
            to: "#059669", 
            shadow: "rgba(16,185,129,0.4)" 
        },
        { 
            id: 'pay',
            icon: "payments", 
            label: "Pay", 
            from: "#8b5cf6", 
            to: "#7c3aed", 
            shadow: "rgba(139,92,246,0.4)" 
        },
        { 
            id: 'history',
            icon: "history", 
            label: "History", 
            from: "#f59e0b", 
            to: "#d97706", 
            shadow: "rgba(245,158,11,0.4)" 
        }
    ];

  return (
    <div className="px-6 mb-12">
      <div className="grid grid-cols-4 gap-4">
        {actions.map((action) => (
            <ActionButton 
                key={action.id}
                icon={action.icon}
                label={action.label}
                gradientFrom={action.from}
                gradientTo={action.to}
                shadowColor={action.shadow}
                onClick={() => onAction(action.id)}
            />
        ))}
      </div>
    </div>
  );
};

export default ActionGrid;