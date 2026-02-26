import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import { Upload, X, Users, FileText } from 'lucide-react';
import { Person } from '../types';
import { cn } from '../lib/utils';

interface NameInputProps {
  onNamesUpdate: (names: Person[]) => void;
  initialNames: Person[];
}

export const NameInput: React.FC<NameInputProps> = ({ onNamesUpdate, initialNames }) => {
  const [textInput, setTextInput] = useState(initialNames.map(p => p.name).join('\n'));
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processNames = (rawText: string) => {
    const names = rawText
      .split(/[\n,]+/)
      .map(n => n.trim())
      .filter(n => n.length > 0)
      .map((name, index) => ({
        id: `${Date.now()}-${index}`,
        name
      }));
    onNamesUpdate(names);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setTextInput(val);
    processNames(val);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      complete: (results) => {
        const namesFromCsv = results.data
          .flat()
          .map(n => String(n).trim())
          .filter(n => n.length > 0);
        
        const newText = namesFromCsv.join('\n');
        setTextInput(newText);
        processNames(newText);
      },
      header: false,
      skipEmptyLines: true,
    });
  };

  const clearNames = () => {
    setTextInput('');
    onNamesUpdate([]);
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-zinc-500" />
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">名單來源</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-[10px] font-bold bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors shadow-sm"
          >
            <Upload className="w-3 h-3" />
            上傳 CSV
          </button>
          <button
            onClick={clearNames}
            className="flex items-center justify-center px-3 py-2 text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 rounded-xl hover:bg-red-100 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept=".csv"
          className="hidden"
        />
      </div>

      <div className="relative flex-1 min-h-0">
        <textarea
          value={textInput}
          onChange={handleTextChange}
          placeholder="在此貼上姓名..."
          className="w-full h-full p-4 text-xs font-mono bg-zinc-50/50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-zinc-500 focus:border-transparent transition-all resize-none placeholder:text-zinc-300"
        />
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-white/80 backdrop-blur border border-zinc-200 rounded-lg text-[9px] font-bold text-zinc-500">
          <FileText className="w-2.5 h-2.5" />
          {initialNames.length} 人
        </div>
      </div>
    </div>
  );
};
