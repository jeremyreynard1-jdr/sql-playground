'use client';

import { Lesson, Challenge, DatasetTheme } from '@/data/types';
import { BookOpen, Lightbulb, Eye, Code2, ChevronRight, Table2 } from 'lucide-react';
import { useState, ReactNode } from 'react';

function highlightSyntax(syntax: string): ReactNode[] {
  const elements: ReactNode[] = [];
  const pattern = /(\b(?:SELECT|FROM|WHERE|AND|OR|ORDER\s+BY|DESC|ASC|LIMIT|JOIN|ON|GROUP\s+BY|HAVING)\b|\b(?:COUNT|AVG|SUM|MIN|MAX)\b|\*|'[^']*')/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(syntax)) !== null) {
    if (match.index > lastIndex) {
      elements.push(<span key={`t-${lastIndex}`} className="text-gray-300">{syntax.slice(lastIndex, match.index)}</span>);
    }
    const word = match[0];
    const upper = word.toUpperCase();
    let colorClass = 'text-gray-300';
    if (['SELECT', 'FROM', 'WHERE', 'JOIN', 'ON', 'GROUP BY', 'HAVING', 'LIMIT'].includes(upper) || upper.startsWith('ORDER')) {
      colorClass = 'text-blue-400';
    } else if (['AND', 'OR'].includes(upper)) {
      colorClass = 'text-amber-400';
    } else if (['ASC', 'DESC'].includes(upper)) {
      colorClass = 'text-emerald-400';
    } else if (['COUNT', 'AVG', 'SUM', 'MIN', 'MAX'].includes(upper)) {
      colorClass = 'text-orange-300';
    } else if (word === '*') {
      colorClass = 'text-orange-300';
    } else if (word.startsWith("'")) {
      colorClass = 'text-emerald-300';
    }
    elements.push(<span key={`m-${match.index}`} className={`${colorClass} font-semibold`}>{word}</span>);
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < syntax.length) {
    elements.push(<span key={`t-${lastIndex}`} className="text-gray-300">{syntax.slice(lastIndex)}</span>);
  }
  return elements;
}

/**
 * Highlight backtick-delimited code in explanation text.
 * Lesson explanations use `backticks` to mark SQL keywords/identifiers.
 * Content inside backticks gets syntax-colored based on what it contains.
 */
function highlightExplanation(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (!part.startsWith('`')) {
      return <span key={i}>{part}</span>;
    }
    const code = part.slice(1, -1);
    // Determine color based on content
    const upper = code.toUpperCase().replace(/\(.*\)/, '').trim();
    let colorClass = 'text-indigo-300'; // default for identifiers
    if (['SELECT', 'FROM', 'WHERE', 'JOIN', 'ON', 'GROUP BY', 'HAVING', 'LIMIT'].includes(upper) || upper === 'ORDER BY') {
      colorClass = 'text-blue-400';
    } else if (['AND', 'OR'].includes(upper)) {
      colorClass = 'text-amber-400';
    } else if (['ASC', 'DESC'].includes(upper)) {
      colorClass = 'text-emerald-400';
    } else if (['COUNT', 'AVG', 'SUM', 'MIN', 'MAX'].includes(upper) || /^(COUNT|AVG|SUM|MIN|MAX)\(/i.test(code)) {
      colorClass = 'text-orange-300';
    } else if (code.startsWith("'")) {
      colorClass = 'text-emerald-300';
    } else if (code.includes(' ')) {
      // Multi-word SQL snippet — use default gray/white
      colorClass = 'text-gray-200';
    }
    return (
      <code key={i} className={`${colorClass} font-mono text-[0.85em] bg-gray-800/60 px-1 py-0.5 rounded`}>
        {code}
      </code>
    );
  });
}

interface LessonPanelProps {
  lesson: Lesson;
  currentChallenge: Challenge;
  challengeIndex: number;
  totalChallenges: number;
  datasetId: string;
  onShowAnswer: () => void;
  isCompleted: boolean;
  dataset: DatasetTheme;
}

export default function LessonPanel({
  lesson,
  currentChallenge,
  challengeIndex,
  totalChallenges,
  datasetId,
  onShowAnswer,
  isCompleted,
  dataset,
}: LessonPanelProps) {
  const [showHints, setShowHints] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);

  const resetHints = () => {
    setShowHints(false);
    setHintLevel(0);
  };

  // Reset hints when challenge changes
  const challengeId = currentChallenge.id;
  const [prevChallengeId, setPrevChallengeId] = useState(challengeId);
  if (challengeId !== prevChallengeId) {
    setPrevChallengeId(challengeId);
    resetHints();
  }

  return (
    <div className="space-y-5">
      {/* Lesson Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
          <BookOpen size={12} />
          Lesson {lesson.id}
        </div>
        <h2 className="text-xl font-bold text-white">{lesson.title}</h2>
        <p className="text-sm text-gray-300 leading-relaxed mt-2">{highlightExplanation(
          typeof lesson.explanation === 'string' ? lesson.explanation : (lesson.explanation[datasetId] || lesson.explanation['movies'])
        )}</p>
      </div>

      {/* Syntax Box */}
      <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-2">
          <Code2 size={12} />
          SYNTAX
        </div>
        <pre className="text-sm font-mono whitespace-pre-wrap">{highlightSyntax(lesson.syntax)}</pre>
      </div>

      {/* Challenge */}
      <div className={`rounded-lg p-4 border ${isCompleted ? 'bg-emerald-950/20 border-emerald-800/30' : 'bg-indigo-950/20 border-indigo-800/30'}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Challenge {challengeIndex + 1} of {totalChallenges}
          </span>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
              Completed
            </span>
          )}
        </div>
        <p className="text-white font-medium">{currentChallenge.prompt[datasetId] || currentChallenge.prompt['movies']}</p>
      </div>

      {/* Available Tables & Columns */}
      <details className="group bg-gray-800/30 border border-gray-700/40 rounded-lg">
        <summary className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors cursor-pointer select-none px-3 py-2.5">
          <ChevronRight size={12} className="transition-transform group-open:rotate-90 shrink-0" />
          <Table2 size={14} className="shrink-0" />
          <span>Available tables &amp; columns</span>
          <span className="text-xs text-gray-600 ml-auto group-open:hidden">(click to expand)</span>
        </summary>
        <div className="px-3 pb-3 pt-1 space-y-2">
          {dataset.tables.map((table) => (
            <div key={table.name} className="bg-gray-900/50 border border-gray-700/30 rounded-lg p-3">
              <p className="text-sm font-semibold text-indigo-300 font-mono mb-1.5">{table.name}</p>
              <div className="flex flex-wrap gap-1.5">
                {table.columns.map((col) => (
                  <span
                    key={col.name}
                    className="text-xs font-mono bg-gray-700/50 text-gray-300 px-2 py-0.5 rounded"
                    title={`${col.type} — ${col.description}`}
                  >
                    {col.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>

      {/* Hints */}
      <div className="space-y-2">
        {!showHints ? (
          <button
            onClick={() => setShowHints(true)}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
          >
            <Lightbulb size={14} />
            Need a hint?
          </button>
        ) : (
          <div className="space-y-2">
            {currentChallenge.hints.slice(0, hintLevel + 1).map((hint, i) => (
              <div key={i} className="flex items-start gap-2 p-3 bg-amber-950/20 border border-amber-800/30 rounded-lg">
                <Lightbulb size={14} className="text-amber-400 mt-0.5 shrink-0" />
                <p className="text-sm text-amber-200">{hint}</p>
              </div>
            ))}
            <div className="flex gap-2">
              {hintLevel < currentChallenge.hints.length - 1 && (
                <button
                  onClick={() => setHintLevel((l) => l + 1)}
                  className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  <ChevronRight size={12} />
                  Next hint
                </button>
              )}
              <button
                onClick={onShowAnswer}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
              >
                <Eye size={12} />
                Show answer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}