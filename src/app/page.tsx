'use client';

import { useState, useCallback, useEffect } from 'react';
import { datasets } from '@/data/datasets';
import { lessons } from '@/data/lessons';
import { DatasetTheme, Challenge } from '@/data/types';
import { initDatabase, executeQuery, compareResults } from '@/lib/sql-engine';
import { QueryResult } from '@/lib/sql-engine';

import IntroFlow from '@/components/IntroFlow';
import ThemeSelector from '@/components/ThemeSelector';
import SqlEditor from '@/components/SqlEditor';
import ResultsTable from '@/components/ResultsTable';
import LessonPanel from '@/components/LessonPanel';
import SchemaExplorer from '@/components/SchemaExplorer';
import ProgressTracker from '@/components/ProgressTracker';
import Survey, { SurveyAnswers } from '@/components/Survey';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

type Feedback = { match: boolean; expected: QueryResult; differences: string[] };
type Screen = 'theme-select' | 'pre-survey' | 'intro' | 'playground' | 'post-survey';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('theme-select');
  const [selectedDatasetId, setSelectedDatasetId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentLessonId, setCurrentLessonId] = useState(1);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [sqlValue, setSqlValue] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [hasRun, setHasRun] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState<Set<string>>(new Set());
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [preSurveyAnswers, setPreSurveyAnswers] = useState<SurveyAnswers | null>(null);
  const [sessionId] = useState(() => crypto.randomUUID());

  const dataset: DatasetTheme | undefined = datasets.find((d) => d.id === selectedDatasetId);
  const lesson = lessons.find((l) => l.id === currentLessonId);
  const challenge: Challenge | undefined = lesson?.challenges[currentChallengeIndex];

  // Select dataset and go to pre-survey
  const handleSelectDataset = useCallback(async (id: string) => {
    setSelectedDatasetId(id);
    setLoading(true);
    const ds = datasets.find((d) => d.id === id);
    if (ds) {
      await initDatabase(ds.seedSQL);
    }
    setLoading(false);
    setScreen('pre-survey');
  }, []);

  // Pre-survey completed — go to intro
  const handlePreSurveyComplete = useCallback((answers: SurveyAnswers) => {
    setPreSurveyAnswers(answers);
    setScreen('intro');
  }, []);

  // Intro completed — go to playground
  const handleIntroComplete = useCallback(() => {
    setScreen('playground');
  }, []);

  // Post-survey completed — handled by Survey component internally (shows comparison)
  const handlePostSurveyComplete = useCallback(() => {
    // The Survey component handles showing the comparison view
  }, []);

  // Run the user's query — receives current editor value directly from CodeMirror
  const handleRun = useCallback((editorValue: string) => {
    const queryText = editorValue || sqlValue;
    if (!queryText.trim() || !challenge || !selectedDatasetId) return;

    setSqlValue(queryText);
    const userResult = executeQuery(queryText);
    setResult(userResult);
    setHasRun(true);

    const expectedSQL = challenge.expectedQueries[selectedDatasetId];
    if (expectedSQL) {
      const comparison = compareResults(userResult, expectedSQL);
      setFeedback(comparison);

      if (comparison.match) {
        setCompletedChallenges((prev) => {
          const next = new Set(prev);
          next.add(challenge.id);
          return next;
        });

        // Check if all challenges in the lesson are done
        if (lesson) {
          const allDone = lesson.challenges.every(
            (c) => completedChallenges.has(c.id) || c.id === challenge.id
          );
          if (allDone) {
            setCompletedLessons((prev) => {
              const next = new Set(prev);
              next.add(lesson.id);
              return next;
            });
          }
        }
      }
    }
  }, [sqlValue, challenge, selectedDatasetId, lesson, completedChallenges]);

  // Navigate challenges
  const goToNextChallenge = useCallback(() => {
    if (!lesson) return;
    if (currentChallengeIndex < lesson.challenges.length - 1) {
      setCurrentChallengeIndex((i) => i + 1);
    } else {
      // Move to next lesson
      const nextLesson = lessons.find((l) => l.id === currentLessonId + 1);
      if (nextLesson) {
        setCurrentLessonId(nextLesson.id);
        setCurrentChallengeIndex(0);
      }
    }
    setSqlValue('');
    setResult(null);
    setFeedback(null);
    setHasRun(false);
  }, [lesson, currentChallengeIndex, currentLessonId]);

  const goToPrevChallenge = useCallback(() => {
    if (currentChallengeIndex > 0) {
      setCurrentChallengeIndex((i) => i - 1);
    } else {
      const prevLesson = lessons.find((l) => l.id === currentLessonId - 1);
      if (prevLesson) {
        setCurrentLessonId(prevLesson.id);
        setCurrentChallengeIndex(prevLesson.challenges.length - 1);
      }
    }
    setSqlValue('');
    setResult(null);
    setFeedback(null);
    setHasRun(false);
  }, [currentChallengeIndex, currentLessonId]);

  const handleShowAnswer = useCallback(() => {
    if (!challenge || !selectedDatasetId) return;
    const answer = challenge.expectedQueries[selectedDatasetId];
    if (answer) {
      setSqlValue(answer);
    }
  }, [challenge, selectedDatasetId]);

  const handleSelectLesson = useCallback((id: number) => {
    setCurrentLessonId(id);
    setCurrentChallengeIndex(0);
    setSqlValue('');
    setResult(null);
    setFeedback(null);
    setHasRun(false);
  }, []);

  const handleResetPlayground = useCallback(() => {
    setSqlValue('');
    setResult(null);
    setFeedback(null);
    setHasRun(false);
  }, []);

  const handleBackToThemes = useCallback(() => {
    setSelectedDatasetId(null);
    setScreen('theme-select');
    setCurrentLessonId(1);
    setCurrentChallengeIndex(0);
    setSqlValue('');
    setResult(null);
    setFeedback(null);
    setHasRun(false);
    setCompletedChallenges(new Set());
    setCompletedLessons(new Set());
    setPreSurveyAnswers(null);
  }, []);

  // Persist progress in localStorage
  useEffect(() => {
    if (!selectedDatasetId) return;
    const key = `sql-playground-progress-${selectedDatasetId}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCompletedChallenges(new Set(data.challenges || []));
        setCompletedLessons(new Set(data.lessons || []));
      } catch {
        // ignore parse errors
      }
    }
  }, [selectedDatasetId]);

  useEffect(() => {
    if (!selectedDatasetId) return;
    const key = `sql-playground-progress-${selectedDatasetId}`;
    localStorage.setItem(
      key,
      JSON.stringify({
        challenges: Array.from(completedChallenges),
        lessons: Array.from(completedLessons),
      })
    );
  }, [completedChallenges, completedLessons, selectedDatasetId]);

  // Theme selector screen (first!)
  if (screen === 'theme-select' || (!selectedDatasetId && screen !== 'intro')) {
    return (
      <ThemeSelector
        datasets={datasets}
        selectedId={loading ? selectedDatasetId : null}
        onSelect={handleSelectDataset}
      />
    );
  }

  // Pre-survey screen
  if (screen === 'pre-survey' && dataset) {
    return (
      <Survey
        mode="pre"
        onComplete={handlePreSurveyComplete}
        datasetIcon={dataset.icon}
        datasetName={dataset.name}
        datasetId={dataset.id}
        sessionId={sessionId}
      />
    );
  }

  // Personalized intro screen (after pre-survey)
  if (screen === 'intro' && dataset) {
    return <IntroFlow dataset={dataset} onComplete={handleIntroComplete} />;
  }

  // Post-survey screen
  if (screen === 'post-survey' && dataset) {
    return (
      <Survey
        mode="post"
        preAnswers={preSurveyAnswers || undefined}
        onComplete={handlePostSurveyComplete}
        onTryAnother={handleBackToThemes}
        datasetIcon={dataset.icon}
        datasetName={dataset.name}
        datasetId={dataset.id}
        sessionId={sessionId}
      />
    );
  }

  if (!dataset || !lesson || !challenge) return null;

  const isFirstChallenge = currentLessonId === 1 && currentChallengeIndex === 0;
  const isLastChallenge =
    currentLessonId === lessons[lessons.length - 1].id &&
    currentChallengeIndex === lesson.challenges.length - 1;

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 bg-gray-900/50 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBackToThemes}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Datasets</span>
          </button>
          <div className="h-4 w-px bg-gray-700" />
          <span className="text-lg">{dataset.icon}</span>
          <span className="font-semibold text-white text-sm">{dataset.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetPlayground}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer px-2 py-1 rounded hover:bg-gray-800"
          >
            <RotateCcw size={12} />
            Reset
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-500 hover:text-gray-300 transition-colors cursor-pointer p-1 rounded hover:bg-gray-800"
          >
            {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar — lessons + progress + schema */}
        <aside
          className={`${
            sidebarOpen ? 'w-80' : 'w-0'
          } shrink-0 border-r border-gray-800 bg-gray-900/30 overflow-y-auto transition-all duration-200 ${
            sidebarOpen ? 'p-4' : 'p-0 overflow-hidden'
          }`}
        >
          <div className="space-y-6 min-w-[272px]">
            <ProgressTracker
              lessons={lessons}
              currentLessonId={currentLessonId}
              completedLessons={completedLessons}
              onSelectLesson={handleSelectLesson}
            />
            <div className="border-t border-gray-800 pt-4">
              <SchemaExplorer dataset={dataset} />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
              {/* Lesson explanation + challenge */}
              <LessonPanel
                lesson={lesson}
                currentChallenge={challenge}
                challengeIndex={currentChallengeIndex}
                totalChallenges={lesson.challenges.length}
                datasetId={dataset.id}
                onShowAnswer={handleShowAnswer}
                isCompleted={completedChallenges.has(challenge.id)}
                dataset={dataset}
              />

              {/* SQL Editor */}
              <SqlEditor value={sqlValue} onChange={setSqlValue} onRun={handleRun} />

              {/* Results */}
              <ResultsTable result={result} feedback={feedback} hasRun={hasRun} />

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2 pb-8">
                <button
                  onClick={goToPrevChallenge}
                  disabled={isFirstChallenge}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isFirstChallenge
                      ? 'text-gray-700 cursor-not-allowed'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                {feedback?.match && !isLastChallenge && (
                  <button
                    onClick={goToNextChallenge}
                    className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-900/30 cursor-pointer animate-pulse"
                  >
                    Next Challenge
                    <ChevronRight size={16} />
                  </button>
                )}

                {!feedback?.match && (
                  <button
                    onClick={goToNextChallenge}
                    disabled={isLastChallenge}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isLastChallenge
                        ? 'text-gray-700 cursor-not-allowed'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    Skip
                    <ChevronRight size={16} />
                  </button>
                )}

                {feedback?.match && isLastChallenge && (
                  <button
                    onClick={() => setScreen('post-survey')}
                    className="flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-900/30 cursor-pointer animate-pulse"
                  >
                    See how you did
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}