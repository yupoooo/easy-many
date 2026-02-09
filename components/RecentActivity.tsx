import React from 'react';

export interface Transaction {
    id: number;
    title: string;
    date: string;
    amount: string;
    isPositive: boolean;
    icon: string;
    borderColorClass: string; 
}

interface RecentActivityProps {
    transactions: Transaction[];
    onSeeAll?: () => void;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ transactions, onSeeAll }) => {
  return (
    <div className="px-6 pb-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Recent Activity
        </h2>
        <button 
            onClick={onSeeAll}
            className="text-primary text-sm font-bold hover:text-primary-glow transition-colors px-3 py-1 rounded-lg hover:bg-white/5"
        >
          See All
        </button>
      </div>
      <div className="flex flex-col gap-4">
        {transactions.length === 0 ? (
            <div className="text-slate-500 text-center py-8 bg-white/5 rounded-2xl border border-dashed border-white/10">
                No recent transactions
            </div>
        ) : (
            transactions.map((tx) => (
                <div 
                    key={tx.id}
                    className={`glass-panel p-4 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-all cursor-pointer group shadow-inner-depth border-l-4 border-l-transparent ${tx.borderColorClass} hover:translate-x-1 duration-200`}
                >
                <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-dark flex items-center justify-center border border-white/5 shadow-inner group-hover:shadow-neon transition-shadow">
                    <span
                    className="material-symbols-outlined text-white"
                    style={{ fontSize: "24px" }}
                    >
                    {tx.icon}
                    </span>
                </div>
                <div>
                    <p className="text-white font-bold text-base">{tx.title}</p>
                    <p className="text-slate-400 text-xs font-medium">
                    {tx.date}
                    </p>
                </div>
                </div>
                <span className={`${tx.isPositive ? 'text-emerald-400' : 'text-white'} font-extrabold text-base tracking-wide`}>
                {tx.amount}
                </span>
            </div>
            ))
        )}
      </div>
    </div>
  );
};

export default RecentActivity;