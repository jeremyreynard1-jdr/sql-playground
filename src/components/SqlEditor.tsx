'use client';

import { useEffect, useRef, useCallback } from 'react';
import { EditorView, keymap, placeholder } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { sql, SQLite } from '@codemirror/lang-sql';
import { defaultKeymap } from '@codemirror/commands';
import { oneDark } from '@codemirror/theme-one-dark';
import { Play } from 'lucide-react';

interface SqlEditorProps {
  value: string;
  onChange: (value: string) => void;
  onRun: (currentValue: string) => void;
}

export default function SqlEditor({ value, onChange, onRun }: SqlEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onRunRef = useRef(onRun);
  const onChangeRef = useRef(onChange);

  onRunRef.current = onRun;
  onChangeRef.current = onChange;

  const handleRun = useCallback(() => {
    const view = viewRef.current;
    const currentDoc = view ? view.state.doc.toString() : '';
    onRunRef.current(currentDoc);
  }, []);

  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        keymap.of([
          ...defaultKeymap,
          {
            key: 'Mod-Enter',
            run: () => {
              handleRun();
              return true;
            },
          },
        ]),
        sql({ dialect: SQLite }),
        oneDark,
        placeholder('Write your SQL query here...'),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
        EditorView.theme({
          '&': {
            fontSize: '15px',
            borderRadius: '8px',
            border: '1px solid #374151',
          },
          '.cm-content': {
            padding: '12px 0 48px 0',
            fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          },
          '.cm-line': {
            padding: '0 16px',
          },
          '.cm-gutters': {
            borderRadius: '8px 0 0 8px',
          },
          '&.cm-focused': {
            outline: '2px solid #6366f1',
            outlineOffset: '-1px',
          },
        }),
        EditorView.lineWrapping,
      ],
    });

    const view = new EditorView({
      state,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync external value changes
  useEffect(() => {
    const view = viewRef.current;
    if (view && value !== view.state.doc.toString()) {
      view.dispatch({
        changes: {
          from: 0,
          to: view.state.doc.length,
          insert: value,
        },
      });
    }
  }, [value]);

  return (
    <div className="relative">
      <div ref={editorRef} className="w-full" />
      <button
        onClick={handleRun}
        className="absolute bottom-3 right-3 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg cursor-pointer"
      >
        <Play size={14} />
        Run
        <span className="text-indigo-300 text-xs ml-1">⌘↵</span>
      </button>
    </div>
  );
}