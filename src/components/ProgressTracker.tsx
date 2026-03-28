'use client';

import { Lesson } from '@/data/types';
import { Check, Lock, CircleDot } from 'lucide-react';

interface ProgressTrackerProps {
  lessons: Lesson[];
  currentLessonId: number;
  completedLessons: Set<number>;
  onSelectLesson: (id: number) => void;
}

export default function ProgressTracker({
  lessons,
  currentLessonId,
  completedLessons,
  onSelectLesson,
}: ProgressTrackerProps) {
  return (
    <div className="space-y-1">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Lessons</h3>
      {lessons.map((lesson, idx) => {
        const isCurrent = lesson.id === currentLessonId;
        const isCompleted = completedLessons.has(lesson.id);
        const isLocked = !isCompleted && idx > 0 && !completedLessons.has(lessons[idx - 1].id) && !isCurrent;

        return (
          <button
            key={lesson.id}
            onClick={() => !isLocked && onSelectLesson(lesson.id)}
            disabled={isLocked}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm transition-all cursor-pointer ${
              isCurrent
                ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-600/30'
                : isCompleted
                ? 'text-gray-300 hover:bg-gray-800/50'
                : isLocked
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <span className="shrink-0">
              {isCompleted ? (
                <Check size={14} className="text-emerald-400" />
              ) : isCurrent ? (
                <CircleDot size={14} className="text-indigo-400" />
              ) : isLocked ? (
                <Lock size={12} className="text-gray-700" />
              ) : (
                <span className="w-3.5 h-3.5 rounded-full border border-gray-600 block" />
              )}
            </span>
            <span className="truncate">
              <span className="text-gray-600 mr-1.5">{lesson.id}.</span>
              {lesson.title}
            </span>
          </button>
        );
      })}
      <div className="pt-3 mt-3 border-t border-gray-800">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{completedLessons.size} / {lessons.length} completed</span>
          <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${(completedLessons.size / lessons.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}