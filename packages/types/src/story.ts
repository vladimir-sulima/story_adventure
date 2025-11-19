export interface Story {
  id: string;
  userId: string;
  title: string;
  parameters: StoryParameters;
  status: StoryStatus;
  createdAt: Date;
  updatedAt: Date;
  currentChapterNumber?: number;
}

export interface StoryParameters {
  genre: Genre;
  theme: string;
  heroName: string;
  heroDescription?: string;
  difficulty: DifficultyLevel;
  storyLength: StoryLength;
  customInstructions?: string;
}

export enum StoryStatus {
  InProgress = 'in_progress',
  Completed = 'completed',
  Abandoned = 'abandoned',
}

export enum Genre {
  Fantasy = 'fantasy',
  SciFi = 'sci_fi',
  Mystery = 'mystery',
  Horror = 'horror',
  Adventure = 'adventure',
  Romance = 'romance',
  Historical = 'historical',
}

export enum DifficultyLevel {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard',
  Expert = 'expert',
}

export enum StoryLength {
  Short = 'short',      // 5-10 chapters
  Medium = 'medium',    // 10-20 chapters
  Long = 'long',        // 20-30 chapters
  Epic = 'epic',        // 30+ chapters
}
