export interface Chapter {
  id: string;
  storyId: string;
  chapterNumber: number;
  type: ChapterType;
  content: ChapterContent;
  choices: Choice[];
  metadata: ChapterMetadata;
  createdAt: Date;
}

export interface ChapterContent {
  narrative: string;
  summary: string;
  imageUrl?: string;
}

export interface Choice {
  id: string;
  text: string;
  consequence?: string;
  difficulty?: DifficultyLevel;
  requiresCheck?: boolean;
}

export interface ChapterMetadata {
  generatedAt: Date;
  aiModel: string;
  tokenCount?: number;
  imagePrompt?: string;
}

export enum ChapterType {
  Standard = 'standard',
  Critical = 'critical',
  Combat = 'combat',
  Checkpoint = 'checkpoint',
  Ending = 'ending',
}

import { DifficultyLevel } from './story';
export type { DifficultyLevel };
