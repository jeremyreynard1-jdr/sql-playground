'use client';

import { QueryResult } from '@/lib/sql-engine';
import { AlertCircle, CheckCircle2, XCircle, Table2 } from 'lucide-react';

interface ResultsTableProps {
  result: QueryResult | null;
  feedback: {
    match: boolean;
    expected: QueryResult;
    differences: string[];
  } | null;
  hasRun: boolean;
}

function DataTable({ columns, values, highlight }: { columns: string[]; values: (string | number | null)[][]; highlight?: 'success' | 'error' | 'neutral' }) {
  const borderColor = highlight === 'success' ? 'border-emerald-700' : highlight === 'error' ? 'border-red-700' : 'border-gray-700';

  return (
    <div className={`overflow-x-auto rounded-lg border ${borderColor}`}>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-800/80">
            {columns.map((col, i) => (
              <th key={i} className="px-4 py-2.5 text-left font-semibold text-gray-200 border-b border-gray-700 whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {values.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-6 text-center text-gray-500 italic">
                No rows returned
              </td>
            </tr>
          ) : (
            values.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-gray-900/50' : 'bg-gray-800/30'}>
                {row.map((val, j) => (
                  <td key={j} className="px-4 py-2 text-gray-300 border-b border-gray-800 whitespace-nowrap">
                    {val === null ? <span className="text-gray-600 italic">NULL</span> : String(val)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {values.length > 0 && (
        <div className="px-4 py-1.5 text-xs text-gray-500 bg-gray-800/50 border-t border-gray-700">
          {values.length} row{values.length !== 1 ? 's' : ''} returned
        </div>
      )}
    </div>
  );
}

export default function ResultsTable({ result, feedback, hasRun }: ResultsTableProps) {
  if (!hasRun) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <Table2 size={40} className="mb-3 text-gray-600" />
        <p className="text-sm">Run your query to see results</p>
        <p className="text-xs text-gray-600 mt-1">Press ⌘+Enter or click Run</p>
      </div>
    );
  }

  if (result?.error) {
    return (
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-4 bg-red-950/30 border border-red-800/50 rounded-lg">
          <AlertCircle size={20} className="text-red-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-red-300 text-sm">Query Error</p>
            <p className="text-red-400/80 text-sm mt-1 font-mono">{result.error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <div className={`flex items-start gap-3 p-4 rounded-lg border ${
          feedback.match
            ? 'bg-emerald-950/30 border-emerald-800/50'
            : 'bg-amber-950/30 border-amber-800/50'
        }`}>
          {feedback.match ? (
            <CheckCircle2 size={20} className="text-emerald-400 mt-0.5 shrink-0" />
          ) : (
            <XCircle size={20} className="text-amber-400 mt-0.5 shrink-0" />
          )}
          <div>
            <p className={`font-medium text-sm ${feedback.match ? 'text-emerald-300' : 'text-amber-300'}`}>
              {feedback.match ? 'Correct! Great job!' : 'Not quite right'}
            </p>
            {feedback.differences.length > 0 && (
              <ul className="mt-1.5 space-y-0.5">
                {feedback.differences.map((diff, i) => (
                  <li key={i} className="text-sm text-amber-400/80">• {diff}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {result && !result.error && (
        <div>
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Your Result</h4>
          {result.columns && result.columns.length > 0 ? (
            <DataTable columns={result.columns} values={result.values || []} highlight={feedback ? (feedback.match ? 'success' : 'error') : 'neutral'} />
          ) : (
            <div className="px-4 py-6 text-center text-gray-500 italic text-sm border border-gray-700 rounded-lg">
              Query returned no results
            </div>
          )}
        </div>
      )}

      {feedback && !feedback.match && feedback.expected?.columns && feedback.expected.columns.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Expected Result</h4>
          <DataTable columns={feedback.expected.columns} values={feedback.expected.values || []} highlight="success" />
        </div>
      )}
    </div>
  );
}