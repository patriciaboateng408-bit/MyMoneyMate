import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Home, History as HistoryIcon, Plus, PieChart, Settings as SettingsIcon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import History from './components/History';
import Settings from './components/Settings';
import Login from './components/Login';
import { Expense } from './types';
import { useAuth } from './context/AuthContext';
import { subscribeToExpenses, addExpense } from './lib/firestore';

type View = 'dashboard' | 'history' | 'analytics' | 'settings';

export default function App() {
  const { user, loading: authLoading } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isAdding, setIsAdding] = useState(false);

  // Fetch expenses from Firestore on load or when user changes
  useEffect(() => {
    if (!user) {
      setExpenses([]);
      return;
    }

    const unsubscribe = subscribeToExpenses(user.id, (data) => {
      setExpenses(data as Expense[]);
    });

    return () => unsubscribe();
  }, [user]);

  const handleAddExpense = async (newExpense: Omit<Expense, 'id'>) => {
    await addExpense(newExpense);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg-deep flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-brand/20 border-t-brand rounded-full animate-spin" />
          <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted">Authorizing Ledger...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-bg-deep flex flex-col font-sans selection:bg-brand/30 uppercase tracking-tight">
      <main className="flex-1 w-full max-w-lg mx-auto p-6 pb-32">
        <AnimatePresence mode="wait">
          {currentView === 'dashboard' && (
            <div key="dashboard">
              <Dashboard 
                expenses={expenses} 
                onShowAll={() => setCurrentView('history')} 
                onAdd={() => setIsAdding(true)}
              />
            </div>
          )}
          {currentView === 'history' && (
            <div key="history">
              <History 
                expenses={expenses} 
                onBack={() => setCurrentView('dashboard')} 
              />
            </div>
          )}
          {currentView === 'settings' && (
            <div key="settings">
              <Settings 
                onBack={() => setCurrentView('dashboard')} 
              />
            </div>
          )}
          
          {/* Placeholder for Analytics */}
          {currentView === 'analytics' && (
            <div key="placeholder" className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
              <div className="p-8 bg-bg-card rounded-2xl border border-border-dim shadow-sm">
                <PieChart className="w-12 h-12 text-text-muted mx-auto" />
              </div>
              <div>
                <h2 className="text-xl font-serif italic text-white">Coming Soon</h2>
                <p className="text-[10px] uppercase tracking-widest text-text-muted mt-2 max-w-[200px]">Advanced treasury insights are being refined.</p>
              </div>
              <button 
                onClick={() => setCurrentView('dashboard')}
                className="text-[10px] uppercase tracking-widest font-bold text-brand hover:text-white transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-md h-20 bg-bg-card/80 rounded-2xl shadow-2xl flex items-center justify-around px-4 z-40 border border-border-dim backdrop-blur-xl">
        <NavButton 
          active={currentView === 'dashboard'} 
          onClick={() => setCurrentView('dashboard')}
          icon={<Home className="w-5 h-5" />}
          label="Home"
        />
        <NavButton 
          active={currentView === 'history'} 
          onClick={() => setCurrentView('history')}
          icon={<HistoryIcon className="w-5 h-5" />}
          label="Records"
        />
        
        {/* Central Add Button */}
        <button 
          onClick={() => setIsAdding(true)}
          className="w-14 h-14 bg-brand rounded-full flex items-center justify-center -translate-y-6 shadow-xl shadow-brand/20 hover:scale-110 active:scale-95 transition-all group"
        >
          <Plus className="w-8 h-8 text-black group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <NavButton 
          active={currentView === 'analytics'} 
          onClick={() => setCurrentView('analytics')}
          icon={<PieChart className="w-5 h-5" />}
          label="Insights"
        />
        <NavButton 
          active={currentView === 'settings'} 
          onClick={() => setCurrentView('settings')}
          icon={<SettingsIcon className="w-5 h-5" />}
          label="Account"
        />
      </nav>

      <AnimatePresence>
        {isAdding && (
          <AddExpense 
            onAdd={handleAddExpense} 
            onClose={() => setIsAdding(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`relative flex flex-col items-center gap-1.5 transition-all ${active ? 'text-white' : 'text-text-muted hover:text-text-dim'}`}
    >
      {icon}
      <span className="text-[9px] font-bold uppercase tracking-[0.15em]">{label}</span>
      {active && (
        <motion.span 
          layoutId="nav-glow"
          className="absolute -bottom-3 w-1 h-1 bg-brand rounded-full shadow-[0_0_8px_#D4AF37]" 
        />
      )}
    </button>
  );
}
