import React from 'react';

interface NavItemProps {
    icon: string;
    active?: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, active, onClick }) => {
    return (
        <button 
            onClick={onClick}
            className={`${active 
                ? 'nav-item-active text-white drop-shadow-[0_0_8px_rgba(19,127,236,0.8)]' 
                : 'text-slate-400 hover:text-white hover:scale-110'
            } flex flex-col items-center justify-center w-14 h-14 transition-all duration-200`}
        >
            <span 
                className={`material-symbols-outlined ${active ? 'filled' : ''}`} 
                style={{ 
                    fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0",
                    fontSize: "28px" 
                }}
            >
                {icon}
            </span>
        </button>
    );
}

interface BottomNavProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    onAdd: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, onAdd }) => {
  return (
    <div className="absolute bottom-8 left-6 right-6 z-50">
      <nav className="glass-panel h-20 rounded-3xl flex items-center justify-around shadow-2xl border-t border-white/10 relative overflow-visible">
        <NavItem 
            icon="home" 
            active={activeTab === 'home'} 
            onClick={() => onTabChange('home')}
        />
        <NavItem 
            icon="pie_chart" 
            active={activeTab === 'analytics'}
            onClick={() => onTabChange('analytics')}
        />
        
        {/* Floating Add Button */}
        <div className="relative -top-8 group">
          <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
          <button 
            onClick={onAdd}
            className="w-16 h-16 rounded-full fab-glow flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 border-4 border-[#0a0f16] relative z-10"
          >
            <span
              className="material-symbols-outlined drop-shadow-md"
              style={{ fontSize: "32px" }}
            >
              add
            </span>
          </button>
        </div>

        <NavItem 
            icon="credit_card" 
            active={activeTab === 'cards'}
            onClick={() => onTabChange('cards')}
        />
        <NavItem 
            icon="person" 
            active={activeTab === 'profile'}
            onClick={() => onTabChange('profile')}
        />
      </nav>
    </div>
  );
};

export default BottomNav;