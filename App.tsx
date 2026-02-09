import React, { useState } from 'react';
import BackgroundEffects from './components/BackgroundEffects';
import Header from './components/Header';
import CreditCard from './components/CreditCard';
import ActionGrid from './components/ActionGrid';
import RecentActivity, { Transaction } from './components/RecentActivity';
import BottomNav from './components/BottomNav';
import Modal from './components/Modal';

// --- View Components (Internal to App to manage shared state easier for this demo) ---

const AnalyticsView = () => (
    <div className="px-6 animate-float">
        <h2 className="text-2xl font-bold text-white mb-6">Spending Analysis</h2>
        <div className="glass-panel p-6 rounded-3xl border border-white/5 relative overflow-hidden">
             <div className="flex items-end justify-between h-48 gap-2">
                {[40, 70, 30, 85, 50, 60, 90].map((h, i) => (
                    <div key={i} className="w-full bg-surface-dark rounded-t-lg relative group">
                        <div 
                            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-accent rounded-t-lg transition-all duration-1000 ease-out group-hover:opacity-80"
                            style={{ height: `${h}%` }}
                        ></div>
                    </div>
                ))}
             </div>
             <div className="flex justify-between mt-4 text-xs text-slate-400 font-bold">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
             </div>
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="glass-panel p-4 rounded-2xl">
                <span className="material-symbols-outlined text-accent mb-2">arrow_downward</span>
                <p className="text-slate-400 text-xs uppercase">Income</p>
                <p className="text-white font-bold text-xl">$4,250</p>
            </div>
            <div className="glass-panel p-4 rounded-2xl">
                <span className="material-symbols-outlined text-red-400 mb-2">arrow_upward</span>
                <p className="text-slate-400 text-xs uppercase">Outcome</p>
                <p className="text-white font-bold text-xl">$1,205</p>
            </div>
        </div>
    </div>
);

const CardsView = () => (
    <div className="flex flex-col gap-6">
        <CreditCard brand="EasyYemen" cardNumber="4589" validThru="12/26" />
        <div className="px-6">
            <CreditCard brand="Visa Platinum" cardNumber="8821" validThru="09/25" />
        </div>
        <div className="px-6">
            <button className="w-full py-4 border-2 border-dashed border-white/20 rounded-3xl text-slate-400 font-bold hover:bg-white/5 hover:border-white/40 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">add_card</span>
                Add New Card
            </button>
        </div>
    </div>
);

const ProfileView = ({ name }: { name: string }) => (
    <div className="px-6">
        <div className="glass-panel p-6 rounded-3xl text-center mb-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-full p-1 mb-4 shadow-neon">
                <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTo574Ie2AU6bynjQb9x6IoCMFK1ubh_IF4Q7Fq3JwodC32WbkdnZN-XD-D1mh60IxlqSO78GzEfADcvsFIk4vS_o9BXTdUVxb4We3KQbELNloHQL0Mj9ASFZsbOM_TPMAaknbnGHAqTaKsOquSUNO615kPpniknaOstftxycaBfdD4s-5B9qD1aIQn1DvNfggBlI7EPuAv3YTg-4N-BKqOwKJsgfVyhNOAt9Fth7WIQIIEpltNSzenfh5HE6RbzSwAptkRyYif7w" 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover border-4 border-[#161e29]"
                />
            </div>
            <h2 className="text-2xl font-bold text-white">{name}</h2>
            <p className="text-slate-400 text-sm">@sara_yemen</p>
        </div>

        <div className="flex flex-col gap-3">
            {['Account Settings', 'Privacy & Security', 'Help & Support', 'Log Out'].map((item) => (
                <button key={item} className="glass-panel p-4 rounded-xl flex items-center justify-between text-white font-medium hover:bg-white/10 transition-colors group">
                    <span>{item}</span>
                    <span className="material-symbols-outlined text-slate-500 group-hover:text-white">chevron_right</span>
                </button>
            ))}
        </div>
    </div>
);

const App: React.FC = () => {
  // State
  const [balance, setBalance] = useState(1250.00);
  const [activeTab, setActiveTab] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'send' | 'receive' | 'pay' | 'add' | 'history'>('send');
  
  // Transaction Data
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
        id: 1,
        title: "Apple Store",
        date: "Today, 10:23 AM",
        amount: "-$120.50",
        isPositive: false,
        icon: "shopping_bag",
        borderColorClass: "hover:border-l-primary"
    },
    {
        id: 2,
        title: "Top Up",
        date: "Yesterday, 4:15 PM",
        amount: "+$500.00",
        isPositive: true,
        icon: "account_balance_wallet",
        borderColorClass: "hover:border-l-accent"
    }
  ]);

  // Form State
  const [amountInput, setAmountInput] = useState('');
  const [recipientInput, setRecipientInput] = useState('');

  const userData = {
    name: "Sara",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTo574Ie2AU6bynjQb9x6IoCMFK1ubh_IF4Q7Fq3JwodC32WbkdnZN-XD-D1mh60IxlqSO78GzEfADcvsFIk4vS_o9BXTdUVxb4We3KQbELNloHQL0Mj9ASFZsbOM_TPMAaknbnGHAqTaKsOquSUNO615kPpniknaOstftxycaBfdD4s-5B9qD1aIQn1DvNfggBlI7EPuAv3YTg-4N-BKqOwKJsgfVyhNOAt9Fth7WIQIIEpltNSzenfh5HE6RbzSwAptkRyYif7w",
  };

  const handleAction = (action: string) => {
    if (action === 'history') {
        // Just switch tab or show full list. For now, let's open a "Full History" modal or keep it simple
        // In a real app, this might navigate to a new page.
        // Let's just create a quick notification for now.
        return; 
    }
    setModalType(action as any);
    setAmountInput('');
    setRecipientInput('');
    setModalOpen(true);
  };

  const handleSubmitTransaction = () => {
    const amount = parseFloat(amountInput);
    if (isNaN(amount) || amount <= 0) return;

    let newBalance = balance;
    let newTx: Transaction = {
        id: Date.now(),
        title: "Transaction",
        date: "Just now",
        amount: `$${amount.toFixed(2)}`,
        isPositive: false,
        icon: "payments",
        borderColorClass: "hover:border-l-primary"
    };

    if (modalType === 'send' || modalType === 'pay') {
        if (amount > balance) {
            alert("Insufficient funds");
            return;
        }
        newBalance -= amount;
        newTx.amount = `-$${amount.toFixed(2)}`;
        newTx.title = recipientInput || (modalType === 'pay' ? 'Bill Payment' : 'Transfer');
        newTx.icon = modalType === 'pay' ? 'receipt_long' : 'send';
    } else if (modalType === 'receive' || modalType === 'add') {
        newBalance += amount;
        newTx.isPositive: true;
        newTx.amount = `+$${amount.toFixed(2)}`;
        newTx.title = "Incoming Transfer";
        newTx.icon = "qr_code_scanner";
        newTx.borderColorClass = "hover:border-l-accent";
    }

    setBalance(newBalance);
    setTransactions([newTx, ...transactions]);
    setModalOpen(false);
  };

  const renderModalContent = () => {
    switch (modalType) {
        case 'send':
        case 'pay':
            return (
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="text-slate-400 text-xs font-bold uppercase ml-1 block mb-2">{modalType === 'pay' ? 'Biller Name' : 'Recipient'}</label>
                        <input 
                            type="text"
                            value={recipientInput}
                            onChange={(e) => setRecipientInput(e.target.value)}
                            placeholder={modalType === 'pay' ? "Electric Company" : "Enter name or ID"}
                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-slate-400 text-xs font-bold uppercase ml-1 block mb-2">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                            <input 
                                type="number" 
                                value={amountInput}
                                onChange={(e) => setAmountInput(e.target.value)}
                                placeholder="0.00"
                                className="w-full bg-black/20 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-primary focus:outline-none transition-all font-mono text-lg"
                            />
                        </div>
                    </div>
                    <button 
                        onClick={handleSubmitTransaction}
                        className="mt-4 w-full bg-primary hover:bg-primary-glow text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all active:scale-95"
                    >
                        {modalType === 'send' ? 'Send Money' : 'Pay Bill'}
                    </button>
                </div>
            );
        case 'receive':
        case 'add':
            return (
                <div className="flex flex-col gap-4 items-center">
                    <div className="bg-white p-4 rounded-2xl mb-2">
                        {/* Mock QR Code */}
                        <div className="w-40 h-40 bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                             <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2.5px)', backgroundSize: '10px 10px' }}></div>
                             <span className="material-symbols-outlined text-4xl text-white">qr_code_2</span>
                        </div>
                    </div>
                    <p className="text-slate-400 text-xs text-center">Scan to receive money instantly</p>
                    
                    <div className="w-full">
                        <label className="text-slate-400 text-xs font-bold uppercase ml-1 block mb-2">Amount to Request (Optional)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                            <input 
                                type="number" 
                                value={amountInput}
                                onChange={(e) => setAmountInput(e.target.value)}
                                placeholder="0.00"
                                className="w-full bg-black/20 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-accent focus:outline-none transition-all font-mono text-lg"
                            />
                        </div>
                    </div>

                    <button 
                        onClick={handleSubmitTransaction}
                        className="mt-2 w-full bg-accent hover:bg-emerald-400 text-black font-bold py-4 rounded-xl shadow-lg shadow-accent/20 transition-all active:scale-95"
                    >
                        Request Funds
                    </button>
                </div>
            );
        default:
            return null;
    }
  };

  const renderContent = () => {
    switch (activeTab) {
        case 'home':
            return (
                <>
                    <div className="px-6 text-center mb-8 pt-2 animate-float">
                        <p className="text-slate-400 text-sm font-bold tracking-widest uppercase mb-2 opacity-80">
                            Total Balance
                        </p>
                        <h1
                            className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 tracking-tight drop-shadow-2xl filter"
                            style={{ textShadow: "0 4px 10px rgba(0,0,0,0.3)" }}
                        >
                            ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </h1>
                    </div>

                    <CreditCard 
                        brand="EasyYemen" 
                        cardNumber="4589" 
                        validThru="12/26" 
                    />

                    <ActionGrid onAction={handleAction} />
                    <RecentActivity transactions={transactions} />
                </>
            );
        case 'analytics':
            return <AnalyticsView />;
        case 'cards':
            return <CardsView />;
        case 'profile':
            return <ProfileView name={userData.name} />;
        default:
            return null;
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen text-slate-900 dark:text-white selection:bg-primary selection:text-white overflow-hidden relative">
      <BackgroundEffects />
      
      <div className="relative z-10 flex flex-col h-screen max-w-md mx-auto shadow-2xl overflow-hidden bg-background-light/30 dark:bg-background-dark/30 backdrop-blur-sm border-x border-white/5">
        <Header name={userData.name} avatarUrl={userData.avatarUrl} />
        
        <main className="flex-1 overflow-y-auto pb-32 scrollbar-hide">
            {renderContent()}
        </main>
        
        <BottomNav 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
            onAdd={() => handleAction('add')}
        />
      </div>

      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={
            modalType === 'send' ? 'Send Money' : 
            modalType === 'receive' ? 'Receive Money' :
            modalType === 'add' ? 'Add Transaction' :
            'Bill Payment'
        }
      >
        {renderModalContent()}
      </Modal>
    </div>
  );
};

export default App;