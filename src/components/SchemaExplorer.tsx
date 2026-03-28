'use client';

import { DatasetTheme } from '@/data/types';
import { Database, Table2, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface SchemaExplorerProps {
  dataset: DatasetTheme;
}

function TableCard({ table }: { table: DatasetTheme['tables'][0] }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="border border-gray-700/50 rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-3 py-2.5 bg-gray-800/50 hover:bg-gray-800 transition-colors text-left cursor-pointer"
      >
        {expanded ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
        <Table2 size={14} className="text-indigo-400" />
        <span className="font-mono text-sm font-medium text-indigo-300">{table.name}</span>
      </button>
      {expanded && (
        <div className="divide-y divide-gray-800">
          <div className="px-3 py-1 flex items-center gap-3 text-[10px] uppercase tracking-wider font-semibold text-gray-600">
            <span className="min-w-[100px]">Column</span>
            <span className="min-w-[50px]">Type</span>
            <span>Description</span>
          </div>
          {table.columns.map((col) => (
            <div key={col.name} className="px-3 py-1.5 flex items-center gap-3 text-xs hover:bg-gray-800/30 group/row" title={`${col.name} (${col.type}) — ${col.description}`}>
              <span className="font-mono text-gray-200 min-w-[100px]">{col.name}</span>
              <span className="text-gray-500 uppercase text-[10px] font-semibold tracking-wider min-w-[50px]">{col.type}</span>
              <span className="text-gray-500 truncate group-hover/row:whitespace-normal">{col.description}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SchemaExplorer({ dataset }: SchemaExplorerProps) {
  return (
    <div className="space-y-3">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-300">
          <Database size={14} className="text-indigo-400" />
          <span>Schema</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">Your tables and their columns — the blueprint of your data.</p>
      </div>
      {dataset.tables.map((table) => (
        <TableCard key={table.name} table={table} />
      ))}
    </div>
  );
}