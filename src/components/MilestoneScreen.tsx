'use client';

import { Trophy, ChevronRight, ArrowRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface MilestoneScreenProps {
  onContinueAdvanced: () => void;
  onFinish: () => void;
}

export default function MilestoneScreen({ onContinueAdvanced, onFinish }: MilestoneScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-950 transition-colors">
      {/* Theme toggle — top right */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="max-w-lg w-full space-y-8 text-center">
        {/* Celebration */}
        <div className="space-y-4">
          <div className="text-6xl">🎉</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Congratulations!
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            You&apos;ve completed <strong className="text-indigo-600 dark:text-indigo-300">SQL Basics</strong>!
          </p>
        </div>

        {/* Skills summary */}
        <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 text-left shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={18} className="text-amber-500 dark:text-amber-400" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Skills you&apos;ve mastered:</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              'SELECT & FROM',
              'Specific columns',
              'WHERE filters',
              'AND / OR',
              'ORDER BY',
              'LIMIT',
              'COUNT, AVG, SUM',
              'GROUP BY',
            ].map((skill) => (
              <div key={skill} className="flex items-center gap-2 text-sm">
                <span className="text-emerald-500 dark:text-emerald-400">✓</span>
                <span className="text-gray-600 dark:text-gray-300">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress saved note */}
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Your progress is saved automatically — you can come back anytime.
        </p>

        {/* Action buttons */}
        <div className="space-y-3">
          <button
            onClick={onContinueAdvanced}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            Continue to Advanced SQL
            <ArrowRight size={16} />
          </button>
          <p className="text-xs text-gray-400 dark:text-gray-500">2 more lessons: HAVING & JOIN</p>

          <button
            onClick={onFinish}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl text-sm font-medium transition-colors border border-gray-200 dark:border-gray-700 cursor-pointer"
          >
            Take the survey & finish
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}