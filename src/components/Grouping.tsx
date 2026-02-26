import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, LayoutGrid, Shuffle, Info } from 'lucide-react';
import { Person, Group } from '../types';
import { cn } from '../lib/utils';

interface GroupingProps {
  names: Person[];
}

export const Grouping: React.FC<GroupingProps> = ({ names }) => {
  const [groupSize, setGroupSize] = useState(4);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isGrouping, setIsGrouping] = useState(false);

  const handleGroup = () => {
    if (names.length === 0) return;
    setIsGrouping(true);

    // Shuffle names
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    
    const newGroups: Group[] = [];
    const numGroups = Math.ceil(shuffled.length / groupSize);

    for (let i = 0; i < numGroups; i++) {
      newGroups.push({
        id: `group-${i}`,
        name: `第 ${i + 1} 組`,
        members: shuffled.slice(i * groupSize, (i + 1) * groupSize)
      });
    }

    // Small delay for effect
    setTimeout(() => {
      setGroups(newGroups);
      setIsGrouping(false);
    }, 600);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between flex-none">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-zinc-500" />
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">分組設定</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/40 p-1 rounded-xl border border-white/60">
            <span className="pl-2 text-[9px] font-black text-zinc-400 uppercase">每組人數</span>
            <input
              type="number"
              min="2"
              max={Math.max(2, names.length)}
              value={groupSize}
              onChange={(e) => setGroupSize(parseInt(e.target.value) || 2)}
              className="w-12 px-2 py-1 text-xs font-black bg-white border border-zinc-200 rounded-lg focus:ring-2 focus:ring-zinc-500 outline-none"
            />
          </div>
          <button
            onClick={handleGroup}
            disabled={isGrouping || names.length === 0}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-md active:scale-95",
              isGrouping || names.length === 0
                ? "bg-zinc-100 text-zinc-300 cursor-not-allowed"
                : "bg-zinc-900 text-white hover:bg-zinc-800"
            )}
          >
            <Shuffle className={cn("w-3 h-3", isGrouping && "animate-spin")} />
            {isGrouping ? "分組中" : "開始分組"}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        {groups.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 h-full overflow-y-auto pr-2 custom-scrollbar">
            {groups.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className="bg-white/40 border border-white/60 rounded-2xl overflow-hidden shadow-sm flex flex-col h-fit"
              >
                <div className="px-4 py-3 bg-white/40 border-b border-white/60 flex items-center justify-between">
                  <h3 className="text-xs font-black text-zinc-900 tracking-tight">{group.name}</h3>
                  <span className="px-1.5 py-0.5 bg-zinc-900 text-white rounded text-[8px] font-black">
                    {group.members.length}
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  {group.members.map((member, mIdx) => (
                    <div key={member.id} className="flex items-center gap-2 group">
                      <span className="text-[8px] font-mono text-zinc-300 group-hover:text-zinc-900 transition-colors">
                        {(mIdx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-bold text-zinc-600">{member.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-white/20 rounded-[32px] border border-dashed border-white/60">
            <LayoutGrid className="w-10 h-10 text-zinc-200 mb-3" />
            <p className="text-zinc-300 text-[10px] font-black uppercase tracking-widest">設定人數並點擊開始</p>
            {names.length === 0 && (
              <div className="mt-4 flex items-center gap-2 px-3 py-1.5 bg-amber-50/50 text-amber-600 rounded-lg text-[9px] font-black border border-amber-100/50 uppercase tracking-wider">
                <Info className="w-3 h-3" />
                請先輸入名單
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
