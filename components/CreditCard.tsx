import React from 'react';

interface CreditCardProps {
    cardNumber: string;
    validThru: string;
    brand: string;
}

const CreditCard: React.FC<CreditCardProps> = ({ cardNumber, validThru, brand }) => {
  return (
    <div className="px-6 mb-12 perspective-[1200px]">
      <div className="relative w-full aspect-[1.586/1] rounded-3xl glass-card p-6 flex flex-col justify-between animate-float transform-style-3d group overflow-hidden border border-white/20">
        <div className="absolute inset-0 bg-primary/30 blur-[60px] -z-10 transform scale-90 translate-y-4"></div>
        <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-br from-white/20 via-transparent to-transparent rotate-45 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none mix-blend-overlay"></div>
        
        <div className="relative z-10 flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md shadow-inner">
              <span
                className="material-symbols-outlined text-white drop-shadow-md"
                style={{ fontSize: "20px" }}
              >
                change_history
              </span>
            </div>
            <span className="text-white font-bold tracking-wider text-lg drop-shadow-md">
              {brand}
            </span>
          </div>
          <span
            className="material-symbols-outlined text-white/90 drop-shadow-lg"
            style={{ fontSize: "36px" }}
          >
            contactless
          </span>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-9 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-md flex items-center justify-center shadow-lg relative overflow-hidden border border-yellow-200/50">
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"></div>
              <div className="w-8 h-5 border border-black/20 rounded-[2px] grid grid-cols-2 grid-rows-2 gap-[1px]">
                <div className="border-r border-b border-black/10"></div>
                <div className="border-b border-black/10"></div>
                <div className="border-r border-black/10"></div>
                <div></div>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-end">
            <p
              className="text-white font-mono text-2xl tracking-widest drop-shadow-lg"
              style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
            >
              •••• {cardNumber}
            </p>
            <div className="flex flex-col items-end">
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                Valid Thru
              </p>
              <p className="text-white font-bold text-sm">{validThru}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[70%] mx-auto h-6 bg-black/40 blur-xl rounded-[100%] mt-[-20px] animate-float-delayed opacity-70 transform scale-y-50"></div>
    </div>
  );
};

export default CreditCard;