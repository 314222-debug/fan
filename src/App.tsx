import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Users2, Sparkles } from 'lucide-react';
import { NameInput } from './components/NameInput';
import { LuckyDraw } from './components/LuckyDraw';
import { Grouping } from './components/Grouping';
import { Person } from './types';
import { cn } from './lib/utils';

type Tab = 'draw' | 'group';

export default function App() {
  const [names, setNames] = useState<Person[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('draw');

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header - Compact */}
      <header className="flex-none px-6 h-14 flex items-center justify-between bg-white/40 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-zinc-900 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-black text-lg tracking-tighter">LuckyDraw Pro</h1>
        </div>
        
        <nav className="flex items-center gap-1 bg-zinc-200/50 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('draw')}
            className={cn(
              "flex items-center gap-2 px-4 py-1 rounded-lg text-xs font-bold transition-all",
              activeTab === 'draw' 
                ? "bg-white text-zinc-900 shadow-sm" 
                : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            <Gift className="w-3.5 h-3.5" />
            獎品抽籤
          </button>
          <button
            onClick={() => setActiveTab('group')}
            className={cn(
              "flex items-center gap-2 px-4 py-1 rounded-lg text-xs font-bold transition-all",
              activeTab === 'group' 
                ? "bg-white text-zinc-900 shadow-sm" 
                : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            <Users2 className="w-3.5 h-3.5" />
            自動分組
          </button>
        </nav>

        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          v2.0 Compact
        </div>
      </header>

      {/* Main Content - Split Pane */}
      <main className="flex-1 flex overflow-hidden p-4 gap-4">
        {/* Left: Input (Fixed Width) */}
        <aside className="w-80 flex flex-col glass-panel rounded-3xl overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">
            <NameInput onNamesUpdate={setNames} initialNames={names} />
          </div>
        </aside>

        {/* Right: Feature (Flexible) */}
        <section className="flex-1 glass-panel rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 overflow-y-auto p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'draw' ? (
                <motion.div
                  key="draw"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <LuckyDraw names={names} />
                </motion.div>
              ) : (
                <motion.div
                  key="group"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <Grouping names={names} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  );
}
