export interface DatasetTheme {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  tables: TableSchema[];
  seedSQL: string;
}

export interface TableSchema {
  name: string;
  columns: ColumnInfo[];
}

export interface ColumnInfo {
  name: string;
  type: string;
  description: string;
}

export interface Lesson {
  id: number;
  title: string;
  concept: string;
  explanation: string;
  syntax: string;
  challenges: Challenge[];
}

export interface Challenge {
  id: string;
  prompt: string;
  hints: string[];
  expectedQuery?: string;
  validationFn: 'exact' | 'result-match';
  expectedResultDescription: string;
}

export interface QueryResult {
  columns: string[];
  values: (string | number | null)[][];
  error?: string;
}

export interface LessonProgress {
  lessonId: number;
  challengesCompleted: string[];
  completed: boolean;
}