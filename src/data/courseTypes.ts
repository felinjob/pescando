import type { QuizQuestion } from '../lib/courseProgress';

export type EditorialChartId =
  | 'cap01-spectral-sensory'
  | 'cap02-thermocline-beach'
  | 'cap03-spool-50w'
  | 'cap04-lines-knots'
  | 'cap06-power-map'
  | 'cap08-catch-release';

export interface EditorialTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ActiveRecallItem {
  question: string;
  hint: string;
}

export interface CourseTrack {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  chapterIds: string[];
}

export interface CourseChapter {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  readingMinutes: number;
  plateImage: string;
  plateCaption: string;
  interactiveToolsLabel: string;
  learningObjectives: string[];
  studyKeyPoints: string[];
  curiosities: Array<{
    title: string;
    text: string;
  }>;
  chapterSummary: string[];
  activeRecall?: ActiveRecallItem[];
  sections: Array<{
    id: string;
    heading: string;
    lead?: string;
    body: string[];
    bullets?: Array<{
      lead: string;
      text: string;
    }>;
    formula?: {
      latexText: string;
      caption?: string;
    };
    tables?: EditorialTable[];
    chartId?: EditorialChartId;
    callout?: {
      label: string;
      text: string;
    };
    scienceCourt?: {
      myth: string;
      verdict: string;
      explanation: string;
    };
    inlineFigure?: {
      src: string;
      alt: string;
      caption: string;
      tag?: string;
    };
  }>;
  quiz: QuizQuestion[];
}

export interface WorldRecordItem {
  species: string;
  scientific: string;
  weight: string;
  imperial: string;
  angler: string;
  location: string;
  note: string;
}

export interface HotspotSpec {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
  title: string;
  detail: string;
  metric: string;
}

export interface FishingSeasonBand {
  id: string;
  region: string;
  title: string;
  months: Array<'closed' | 'peak' | 'good' | 'off'>;
  summary: string;
}

export interface BackpackKit {
  id: string;
  label: string;
  subtitle: string;
  items: string[];
}
