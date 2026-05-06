import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, ChevronRight } from 'lucide-react';
import { Expense, CategoryId } from '../types';
import { CATEGORIES } from '../constants';
import * as Icons from 'lucide-react';

interface DashboardProps {
  expenses: Expense[];
  onShowAll: () => void;
  onAdd: () => void;
}

export default function Dashboard({ expenses, onShowAll, onAdd }: DashboardProps) {
  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const recentExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  const getCategoryTheme = (id: CategoryId) => {
    return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      {/* Header Stat */}
      <section className="bg-bg-card border border-border-dim p-8 rounded-2xl shadow-sm relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-[1px] h-3 bg-brand" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Personal Treasury</span>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic text-brand">$</span>
            <h1 className="text-6xl font-serif text-white tracking-tight">
              {totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h1>
          </div>
          
          <div className="mt-10 space-y-3">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
              <span>Monthly Allocation</span>
              <span className="text-white">72% Consumed</span>
            </div>
            <div className="h-[1px] w-full bg-border-dim overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '72%' }}
                className="h-full bg-brand" 
              />
            </div>
          </div>
        </motion.div>

        {/* Subtle decorative grain/glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4">
        <button 
          onClick={onAdd}
          className="bg-bg-card p-6 rounded-xl border border-border-dim hover:border-brand/40 transition-all group flex flex-col gap-4 text-left"
        >
          <div className="w-10 h-10 border border-border-dim rounded-lg flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all">
            <Icons.Plus className="w-5 h-5 text-brand group-hover:text-black" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">Record</h3>
            <p className="text-[10px] text-text-muted mt-1">Manual Entry</p>
          </div>
        </button>
        <button 
          className="bg-bg-card p-6 rounded-xl border border-border-dim hover:border-brand/40 transition-all group flex flex-col gap-4 text-left"
        >
          <div className="w-10 h-10 border border-border-dim rounded-lg flex items-center justify-center group-hover:border-white transition-all">
            <TrendingUp className="w-5 h-5 text-text-muted group-hover:text-white" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">Forecast</h3>
            <p className="text-[10px] text-text-muted mt-1">Market Trends</p>
          </div>
        </button>
      </section>

      {/* Recent Activity */}
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-border-dim pb-3">
          <h2 className="text-xl font-serif italic text-white tracking-tight">Recent Ledger</h2>
          <button 
            onClick={onShowAll}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted hover:text-brand transition-colors flex items-center gap-2"
          >
            History
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-0.5">
          {recentExpenses.length === 0 ? (
            <div className="p-12 text-center border border-dashed border-border-dim rounded-xl">
              <p className="text-[10px] uppercase tracking-widest text-text-muted">Void - No Data Found</p>
            </div>
          ) : (
            recentExpenses.map((expense, idx) => {
              const theme = getCategoryTheme(expense.categoryId);
              return (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={expense.id}
                  className="bg-bg-deep py-6 border-b border-[#1A1A1A] flex items-center gap-5 group hover:px-2 transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 border border-border-dim rounded-sm flex items-center justify-center shrink-0 group-hover:border-brand transition-all">
                    <span className="text-[10px] font-bold text-text-muted uppercase group-hover:text-brand">
                      {theme.label.substring(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-white truncate leading-none">{expense.note || theme.label}</h4>
                    <p className="text-[9px] uppercase tracking-widest text-text-muted mt-2">
                      {new Date(expense.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} — {theme.label}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-serif text-brand">
                      -${expense.amount.toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
