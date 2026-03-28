'use client';

import initSqlJs, { Database } from 'sql.js';

let db: Database | null = null;
let initPromise: Promise<void> | null = null;

export async function initDatabase(seedSQL: string): Promise<void> {
  const SQL = await initSqlJs({
    locateFile: () => '/sql-wasm.wasm',
  });

  if (db) {
    db.close();
  }

  db = new SQL.Database();
  db.run(seedSQL);
  initPromise = null;
}

export function ensureInit(seedSQL: string): Promise<void> {
  if (!initPromise) {
    initPromise = initDatabase(seedSQL);
  }
  return initPromise;
}

export interface QueryResult {
  columns: string[];
  values: (string | number | null)[][];
  error?: string;
}

export function executeQuery(sql: string): QueryResult {
  if (!db) {
    return { columns: [], values: [], error: 'Database not initialized' };
  }

  try {
    const trimmed = sql.trim().replace(/;$/, '');

    // Only allow SELECT statements for safety
    if (!/^\s*SELECT/i.test(trimmed)) {
      return {
        columns: [],
        values: [],
        error: 'Only SELECT statements are allowed in this playground.',
      };
    }

    const results = db.exec(trimmed);
    if (results.length === 0) {
      return { columns: [], values: [] };
    }

    // sql.js may minify 'columns' to 'lc' in some builds
    const raw = results[0] as Record<string, unknown>;
    const columns = (raw.columns ?? raw.lc) as string[];

    return {
      columns,
      values: results[0].values as (string | number | null)[][],
    };
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return { columns: [], values: [], error: message };
  }
}

export function compareResults(
  userResult: QueryResult,
  expectedSQL: string
): { match: boolean; expected: QueryResult; differences: string[] } {
  const expected = executeQuery(expectedSQL);
  const differences: string[] = [];

  if (!userResult || !userResult.columns || !userResult.values) {
    return { match: false, expected, differences: ['No query result to compare'] };
  }

  if (userResult.error) {
    return { match: false, expected, differences: [`Query error: ${userResult.error}`] };
  }

  if (expected.error) {
    return { match: false, expected, differences: ['Could not generate expected result'] };
  }

  // Check column count
  if (userResult.columns.length !== expected.columns.length) {
    differences.push(
      `Expected ${expected.columns.length} column${expected.columns.length !== 1 ? 's' : ''} (${expected.columns.join(', ')}), but got ${userResult.columns.length} (${userResult.columns.join(', ')})`
    );
  }

  // Check row count
  if (userResult.values.length !== expected.values.length) {
    differences.push(
      `Expected ${expected.values.length} row${expected.values.length !== 1 ? 's' : ''}, but got ${userResult.values.length}`
    );
  }

  // If columns and rows match, check actual values
  if (differences.length === 0) {
    const userSorted = [...userResult.values].map((r) => r.join('|')).sort();
    const expectedSorted = [...expected.values].map((r) => r.join('|')).sort();

    // First check if order matters (if expected has ORDER BY)
    const hasOrderBy = expectedSQL.toUpperCase().includes('ORDER BY');

    if (hasOrderBy) {
      // Order matters - compare directly
      for (let i = 0; i < expected.values.length; i++) {
        const userRow = userResult.values[i]?.join('|');
        const expectedRow = expected.values[i]?.join('|');
        if (userRow !== expectedRow) {
          differences.push('Row values or ordering don\'t match the expected result');
          break;
        }
      }
    } else {
      // Order doesn't matter - compare sorted
      for (let i = 0; i < expectedSorted.length; i++) {
        if (userSorted[i] !== expectedSorted[i]) {
          differences.push('Some row values don\'t match the expected result');
          break;
        }
      }
    }
  }

  return {
    match: differences.length === 0,
    expected,
    differences,
  };
}