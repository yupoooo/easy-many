import React from 'react';

interface HeaderProps {
    name: string;
    avatarUrl: string;
}

const Header: React.FC<HeaderProps> = ({ name, avatarUrl }) => {
  return (
    <header className="flex items-center justify-between p-6 pt-8 z-20">
      <div className="flex items-center gap-3">
        <div className="relative group cursor-pointer">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-full opacity-75 group-hover:opacity-100 blur transition duration-200"></div>
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
            <img
              alt="User profile avatar"
              className="w-full h-full object-cover"
              src={avatarUrl}
            />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 font-medium tracking-wider">
            WELCOME BACK
          </span>
          <span className="text-white font-bold text-lg">{name}</span>
        </div>
      </div>
      <button className="relative w-12 h-12 flex items-center justify-center rounded-full glass-panel hover:bg-white/10 transition-all active:scale-95 group shadow-lg">
        <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-surface-dark z-10 shadow-md"></span>
        <span
          className="material-symbols-outlined text-slate-300 group-hover:text-white transition-colors drop-shadow-md"
          style={{ fontSize: "24px" }}
        >
          notifications
        </span>
      </button>
    </header>
  );
};

export default Header;