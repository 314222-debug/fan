import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Play, Settings2, UserCheck } from 'lucide-react';
import { Person } from '../types';
import { cn } from '../lib/utils';

interface LuckyDrawProps {
  names: Person[];
}

export const LuckyDraw: React.FC<LuckyDrawProps> = ({ names }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [winner, setWinner] = useState<Person | null>(null);
  const [drawnNames, setDrawnNames] = useState<Set<string>>(new Set());
  const [allowRepeat, setAllowRepeat] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const availableNames = allowRepeat 
    ? names 
    : names.filter(n => !drawnNames.has(n.id));

  const startDraw = () => {
    if (availableNames.length === 0) return;
    
    setIsDrawing(true);
    setWinner(null);

    let count = 0;
    const totalSteps = 30;
    const interval = setInterval(() => {
      setCurrentIndex(Math.floor(Math.random() * availableNames.length));
      count++;
      
      if (count >= totalSteps) {
        clearInterval(interval);
        const finalWinner = availableNames[Math.floor(Math.random() * availableNames.length)];
        setWinner(finalWinner);
        setIsDrawing(false);
        
        if (!allowRepeat) {
          setDrawnNames(prev => new Set(prev).add(finalWinner.id));
        }
        
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#3b82f6', '#f59e0b']
        });
      }
    }, 80);
  };

  const resetDraw = () => {
    setDrawnNames(new Set());
    setWinner(null);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between flex-none">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-zinc-500" />
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">抽籤設定</h2>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={allowRepeat}
                onChange={(e) => setAllowRepeat(e.target.checked)}
                className="sr-only"
              />
              <div className={cn(
                "w-8 h-4 rounded-full transition-colors",
                allowRepeat ? "bg-emerald-500" : "bg-zinc-200"
              )} />
              <div className={cn(
                "absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform",
                allowRepeat ? "translate-x-4" : "translate-x-0"
              )} />
            </div>
            <span className="text-[10px] font-bold text-zinc-500 group-hover:text-zinc-900 transition-colors">
              允許重複
            </span>
          </label>
          <button
            onClick={resetDraw}
            className="flex items-center gap-2 px-2 py-1 text-[10px] font-bold text-zinc-400 hover:text-zinc-900 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            重置
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center min-h-0 bg-white/40 rounded-[32px] border border-white/60 overflow-hidden shadow-inner">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-zinc-900 rounded-full" />
          <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-zinc-900 rotate-45" />
        </div>

        <AnimatePresence mode="wait">
          {isDrawing ? (
            <motion.div
              key="drawing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900"
            >
              {availableNames[currentIndex]?.name}
            </motion.div>
          ) : winner ? (
            <motion.div
              key="winner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="p-3 bg-emerald-100 rounded-full">
                <Trophy className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-1">恭喜中獎</p>
                <h3 className="text-6xl md:text-8xl font-black tracking-tighter text-zinc-900">{winner.name}</h3>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-3"
            >
              <div className="p-4 bg-zinc-100/50 rounded-full inline-block">
                <UserCheck className="w-10 h-10 text-zinc-300" />
              </div>
              <p className="text-zinc-300 text-xs font-bold uppercase tracking-widest">
                {availableNames.length === 0 ? "沒有可抽取的名單" : "準備好開始了嗎？"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-8">
          <button
            onClick={startDraw}
            disabled={isDrawing || availableNames.length === 0}
            className={cn(
              "flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl active:scale-95",
              isDrawing || availableNames.length === 0
                ? "bg-zinc-100 text-zinc-300 cursor-not-allowed"
                : "bg-zinc-900 text-white hover:bg-zinc-800 hover:-translate-y-1"
            )}
          >
            <Play className={cn("w-4 h-4 fill-current", isDrawing && "animate-pulse")} />
            {isDrawing ? "正在抽取..." : "開始抽籤"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-none">
        <div className="p-4 bg-white/40 border border-white/60 rounded-2xl">
          <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">剩餘人數</p>
          <p className="text-xl font-black text-zinc-900">{availableNames.length}</p>
        </div>
        <div className="p-4 bg-white/40 border border-white/60 rounded-2xl">
          <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">已中獎</p>
          <p className="text-xl font-black text-zinc-900">{drawnNames.size}</p>
        </div>
      </div>
    </div>
  );
};
