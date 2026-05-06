import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Calendar } from 'lucide-react';
import { Expense, CategoryId } from '../types';
import { CATEGORIES } from '../constants';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

interface HistoryProps {
  expenses: Expense[];
  onBack: () => void;
}

export default function History({ expenses, onBack }: HistoryProps) {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<CategoryId | 'all'>('all');

  const filteredExpenses = expenses
    .filter(e => {
      const matchesSearch = e.note.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = filterCategory === 'all' || e.categoryId === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getCategoryTheme = (id: CategoryId) => {
    return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
  };

  return (
    <div className="flex flex-col h-full space-y-8 animate-in slide-in-from-right duration-700">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="p-3 bg-bg-card border border-border-dim hover:border-brand transition-all rounded-lg shrink-0">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-2xl font-serif italic text-white text-center">Transaction Ledger</h1>
        <div className="w-12 shrink-0" /> {/* Spacer */}
      </header>

      <div className="space-y-6">
        <div className="relative group">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-brand transition-colors" />
          <input
            type="text"
            placeholder="Search Records..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-border-dim focus:border-brand ring-0 rounded-none text-xs font-medium uppercase tracking-widest transition-all placeholder:text-[#333]"
          />
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all border ${
              filterCategory === 'all' 
                ? 'bg-brand border-brand text-black shadow-lg shadow-brand/10' 
                : 'bg-transparent border-border-dim text-text-muted hover:border-text-dim'
            }`}
          >
            All Fields
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all border ${
                filterCategory === cat.id 
                  ? 'bg-brand border-brand text-black shadow-lg shadow-brand/10' 
                  : 'bg-transparent border-border-dim text-text-muted hover:border-text-dim'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-1">
        {filteredExpenses.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
            <div className="w-12 h-12 border border-border-dim border-dashed rounded-lg flex items-center justify-center">
              <Icons.Search className="w-5 h-5 text-[#222]" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#333]">No matching entries found</p>
          </div>
        ) : (
          filteredExpenses.map((expense) => {
            const theme = getCategoryTheme(expense.categoryId);
            return (
              <motion.div
                layout
                key={expense.id}
                className="bg-transparent py-5 border-b border-[#1A1A1A] flex items-center gap-5 hover:bg-white/[0.02] transition-all px-1"
              >
                <div 
                  className="w-10 h-10 border border-border-dim rounded-sm flex items-center justify-center shrink-0"
                >
                  <span className="text-[9px] font-bold text-text-muted uppercase tracking-tighter">
                    {theme.label.substring(0, 2)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-white truncate leading-none">{expense.note || theme.label}</h4>
                  <p className="text-[9px] font-bold text-text-muted uppercase tracking-[0.15em] mt-3">
                    {new Date(expense.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-serif text-brand tracking-tight">
                    -${expense.amount.toFixed(2)}
                  </p>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
