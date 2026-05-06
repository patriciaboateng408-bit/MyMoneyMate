import React from 'react';
import { motion } from 'motion/react';
import { User, LogOut, ArrowLeft, Shield, Bell, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SettingsProps {
  onBack: () => void;
}

export default function Settings({ onBack }: SettingsProps) {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col h-full space-y-10 animate-in slide-in-from-right duration-700">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="p-3 bg-bg-card border border-border-dim hover:border-brand transition-all rounded-lg shrink-0">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-2xl font-serif italic text-white text-center">User Account</h1>
        <div className="w-12 shrink-0" />
      </header>

      <section className="bg-bg-card border border-border-dim p-8 rounded-2xl relative overflow-hidden">
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-20 h-20 rounded-full border-2 border-brand bg-brand/10 flex items-center justify-center">
            <span className="text-2xl font-serif italic text-brand">
              {user?.name?.[0] || user?.email?.[0]}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-serif text-white">{user?.name || 'Treasury Officer'}</h3>
            <p className="text-[10px] uppercase tracking-widest text-text-muted mt-1">{user?.email}</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </section>

      <nav className="space-y-2">
        <SettingsButton icon={<Shield className="w-4 h-4" />} label="Security & Privacy" />
        <SettingsButton icon={<Bell className="w-4 h-4" />} label="Notifications" />
        <SettingsButton icon={<Moon className="w-4 h-4" />} label="Display Theme" />
        
        <div className="pt-8">
          <button 
            onClick={logout}
            className="w-full flex items-center justify-between p-6 bg-bg-card border border-border-dim rounded-xl hover:border-red-500/50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 border border-border-dim rounded-lg group-hover:border-red-500/50 transition-all">
                <LogOut className="w-4 h-4 text-text-muted group-hover:text-red-400" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-red-400">Sign Out of Session</span>
            </div>
          </button>
        </div>
      </nav>

      <footer className="mt-auto text-center">
        <p className="text-[8px] uppercase tracking-[0.4em] text-text-muted opacity-50">SpendWise Refined Finance v1.0.4</p>
      </footer>
    </div>
  );
}

function SettingsButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-6 bg-transparent border-b border-border-dim/30 hover:bg-white/[0.02] transition-all group">
      <div className="flex items-center gap-4">
        <div className="text-text-muted group-hover:text-brand transition-all">
          {icon}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-white transition-all">{label}</span>
      </div>
      <div className="w-1.5 h-1.5 rounded-full bg-border-dim group-hover:bg-brand transition-all" />
    </button>
  );
}
