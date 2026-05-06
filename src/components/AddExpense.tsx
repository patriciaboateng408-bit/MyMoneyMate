import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Calendar, Type, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { CategoryId, Expense } from '../types';
import * as Icons from 'lucide-react';

interface AddExpenseProps {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
  onClose: () => void;
}

export default function AddExpense({ onAdd, onClose }: AddExpenseProps) {
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId>('other');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;

    onAdd({
      amount: Number(amount),
      categoryId,
      note,
      date: new Date(date).toISOString(),
    });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm md:flex md:items-center md:justify-center p-4"
    >
      <motion.div
        initial={{ y: '100%', scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: '100%', scale: 0.95 }}
        className="w-full h-full md:h-auto md:max-w-md rounded-2xl bg-bg-deep flex flex-col p-8 border border-border-dim shadow-2xl relative"
      >
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-serif italic text-white tracking-tight">Record Entry</h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted mt-1">Manual Ledger Update</p>
          </div>
          <button onClick={onClose} className="p-3 border border-border-dim hover:border-brand rounded-lg transition-colors group">
            <X className="w-5 h-5 text-text-muted group-hover:text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-10">
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Transaction Amount</label>
            <div className="relative group">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl font-serif italic text-brand">$</span>
              <input
                autoFocus
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-8 py-2 text-6xl font-serif text-white focus:outline-none placeholder:text-[#1A1A1A] bg-transparent border-b border-border-dim focus:border-brand transition-colors"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Allocation Category</label>
            <div className="grid grid-cols-4 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className={`flex flex-col items-center gap-3 py-4 rounded-xl border transition-all ${
                    categoryId === cat.id 
                      ? 'bg-brand border-brand text-black shadow-lg shadow-brand/20' 
                      : 'bg-bg-card border-border-dim text-text-muted hover:border-text-dim'
                  }`}
                >
                  <span className="text-[9px] font-bold uppercase tracking-tight truncate w-full px-1 text-center">
                    {cat.label.substring(0, 4)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border-dim/50">
            <div className="flex items-center gap-4 py-2 border-b border-border-dim/30">
              <Calendar className="w-4 h-4 text-text-muted" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent text-[11px] uppercase tracking-widest font-bold text-white focus:outline-none flex-1"
              />
            </div>

            <div className="flex items-center gap-4 py-2 border-b border-border-dim/30">
              <Type className="w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="DESCRIPTION OR MEMO..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="bg-transparent text-[11px] uppercase tracking-widest font-bold text-white focus:outline-none flex-1 placeholder:text-[#222]"
              />
            </div>
          </div>

          <div className="mt-auto pt-4">
            <button
              type="submit"
              className="w-full py-5 bg-brand text-black rounded-xl font-bold uppercase tracking-[0.25em] text-xs shadow-xl hover:bg-white transition-all flex items-center justify-center gap-3"
            >
              Sign Record
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
