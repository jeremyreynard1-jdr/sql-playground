'use client';

import { DatasetTheme } from '@/data/types';
import ThemeToggle from './ThemeToggle';

interface ThemeSelectorProps {
  datasets: DatasetTheme[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

// Pastel card styles per dataset color — light and dark variants
const cardStyles: Record<string, {
  bg: string; border: string; hoverBorder: string; title: string; selectedRing: string;
}> = {
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-500/10',
    border: 'border-purple-200 dark:border-purple-500/20',
    hoverBorder: 'hover:border-purple-300 dark:hover:border-purple-400/40',
    title: 'text-purple-700 dark:text-purple-300',
    selectedRing: 'ring-2 ring-purple-400/50 border-purple-400 dark:border-purple-400/60',
  },
  green: {
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    border: 'border-emerald-200 dark:border-emerald-500/20',
    hoverBorder: 'hover:border-emerald-300 dark:hover:border-emerald-400/40',
    title: 'text-emerald-700 dark:text-emerald-300',
    selectedRing: 'ring-2 ring-emerald-400/50 border-emerald-400 dark:border-emerald-400/60',
  },
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    border: 'border-blue-200 dark:border-blue-500/20',
    hoverBorder: 'hover:border-blue-300 dark:hover:border-blue-400/40',
    title: 'text-blue-700 dark:text-blue-300',
    selectedRing: 'ring-2 ring-blue-400/50 border-blue-400 dark:border-blue-400/60',
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-500/10',
    border: 'border-orange-200 dark:border-orange-500/20',
    hoverBorder: 'hover:border-orange-300 dark:hover:border-orange-400/40',
    title: 'text-orange-700 dark:text-orange-300',
    selectedRing: 'ring-2 ring-orange-400/50 border-orange-400 dark:border-orange-400/60',
  },
  pink: {
    bg: 'bg-pink-50 dark:bg-pink-500/10',
    border: 'border-pink-200 dark:border-pink-500/20',
    hoverBorder: 'hover:border-pink-300 dark:hover:border-pink-400/40',
    title: 'text-pink-700 dark:text-pink-300',
    selectedRing: 'ring-2 ring-pink-400/50 border-pink-400 dark:border-pink-400/60',
  },
};

export default function ThemeSelector({ datasets, selectedId, onSelect }: ThemeSelectorProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gray-50 dark:bg-gray-950 transition-colors">
      {/* Theme toggle — top right */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
          SQL 101 <span className="text-indigo-600 dark:text-indigo-400">Playground</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-lg mx-auto leading-relaxed">
          Learn SQL by querying fun datasets. Pick a topic that excites you!
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-5xl w-full">
        {datasets.map((ds) => {
          const isSelected = ds.id === selectedId;
          const style = cardStyles[ds.color] || cardStyles.blue;

          return (
            <button
              key={ds.id}
              onClick={() => onSelect(ds.id)}
              className={`relative rounded-2xl p-6 text-left transition-all duration-200 cursor-pointer border ${style.bg} ${
                isSelected
                  ? style.selectedRing
                  : `${style.border} ${style.hoverBorder}`
              } hover:scale-[1.02] active:scale-[0.98]`}
            >
              <span className="text-5xl block mb-4">{ds.icon}</span>
              <h3 className={`text-lg font-bold mb-1.5 ${style.title}`}>
                {ds.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {ds.description}
              </p>
              {isSelected && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <span className="text-xs text-gray-400">Loading</span>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer hint */}
      <p className="mt-10 text-xs text-gray-400 dark:text-gray-600">
        Each dataset has the same lessons — pick whichever sounds most fun!
      </p>
    </div>
  );
}