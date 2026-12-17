export interface NoteEntry {
  title: string;
  summary: string;
  date: string;
  href?: string;
}

export const notes: readonly NoteEntry[] = [];
