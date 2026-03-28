'use client';

import { useState } from 'react';
import { ArrowRight, BarChart3, RefreshCw } from 'lucide-react';
import { submitSurveyData } from '@/lib/analytics';

export interface SurveyAnswers {
  comfort: number;
}

interface SurveyProps {
  mode: 'pre' | 'post';
  preAnswers?: SurveyAnswers;
  onComplete: (answers: SurveyAnswers) => void;
  onTryAnother?: () => void;
  datasetIcon?: string;
  datasetName?: string;
  datasetId?: string;
  sessionId?: string;
}

const comfortLabels = [
  'Never heard of it',
  'Heard of it',
  'Tried it once or twice',
  'Somewhat comfortable',
  'Very confident',
];

function ScaleQuestion({
  question,
  labels,
  value,
  onChange,
}: {
  question: string;
  labels: string[];
  value: number | null;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-white font-medium">{question}</p>
      <div className="flex gap-2">
        {labels.map((label, i) => (
          <button
            key={i}
            onClick={() => onChange(i + 1)}
            className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all cursor-pointer ${
              value === i + 1
                ? 'bg-indigo-600/30 border-indigo-500 text-white'
                : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200'
            }`}
          >
            <span className="text-lg font-bold">{i + 1}</span>
            <span className="text-xs text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ComparisonBar({ label, before, after }: { label: string; before: number; after: number }) {
  const improved = after > before;
  const same = after === before;
  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-300 font-medium">{label}</p>
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 w-12">Before</span>
          <div className="flex-1 h-4 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gray-600 rounded-full transition-all duration-700"
              style={{ width: `${(before / 5) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 w-6 text-right">{before}/5</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 w-12">After</span>
          <div className="flex-1 h-4 bg-gray-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                improved ? 'bg-emerald-500' : same ? 'bg-indigo-500' : 'bg-amber-500'
              }`}
              style={{ width: `${(after / 5) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 w-6 text-right">{after}/5</span>
        </div>
      </div>
    </div>
  );
}

export default function Survey({ mode, preAnswers, onComplete, onTryAnother, datasetIcon, datasetName, datasetId, sessionId }: SurveyProps) {
  const [comfort, setComfort] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = comfort !== null;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    onComplete({ comfort });
    if (datasetId && sessionId) {
      submitSurveyData({
        sessionId,
        datasetId,
        surveyMode: mode,
        comfort,
      });
    }
  };

  // Post-survey comparison view
  if (mode === 'post' && submitted && preAnswers) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
        <div className="max-w-lg w-full space-y-8">
          <div className="text-center space-y-3">
            <div className="text-5xl mb-2">&#127881;</div>
            <h1 className="text-3xl font-bold text-white">Congratulations!</h1>
            <p className="text-gray-400">
              You completed all 10 lessons{datasetName ? ` with the ${datasetName} dataset` : ''}. Here&apos;s how your confidence changed:
            </p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
              <BarChart3 size={14} />
              Your Progress
            </div>
            <ComparisonBar
              label="How comfortable are you with SQL?"
              before={preAnswers.comfort}
              after={comfort!}
            />
          </div>

          {onTryAnother && (
            <div className="text-center">
              <button
                onClick={onTryAnother}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors cursor-pointer"
              >
                <RefreshCw size={16} />
                Try the basics again with another dataset
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="max-w-lg w-full space-y-8">
        <div className="text-center space-y-3">
          {mode === 'pre' ? (
            <>
              <h1 className="text-3xl font-bold text-white">Before we start...</h1>
              <p className="text-gray-400">
                One quick question so we can track your progress.{datasetIcon ? ` ${datasetIcon}` : ''}
              </p>
            </>
          ) : (
            <>
              <div className="text-5xl mb-2">&#127881;</div>
              <h1 className="text-3xl font-bold text-white">You did it!</h1>
              <p className="text-gray-400">
                You completed all 10 lessons{datasetName ? ` with the ${datasetName} dataset` : ''}! Let&apos;s see how you feel now.
              </p>
            </>
          )}
        </div>

        <div className="space-y-6">
          <ScaleQuestion
            question="How comfortable are you with SQL?"
            labels={comfortLabels}
            value={comfort}
            onChange={setComfort}
          />
        </div>

        <div className="text-center">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`inline-flex items-center gap-2 px-8 py-3 rounded-xl font-medium text-lg transition-all cursor-pointer ${
              canSubmit
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/30'
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
            }`}
          >
            {mode === 'pre' ? "Let's go" : 'See my progress'}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}