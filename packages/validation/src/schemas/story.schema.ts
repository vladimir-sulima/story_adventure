import { z } from 'zod';

export const storyParametersSchema = z.object({
  genre: z.enum(['fantasy', 'sci_fi', 'mystery', 'horror', 'adventure', 'romance', 'historical']),
  theme: z.string().min(3, 'Theme must be at least 3 characters'),
  heroName: z.string().min(2, 'Hero name must be at least 2 characters'),
  heroDescription: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard', 'expert']),
  storyLength: z.enum(['short', 'medium', 'long', 'epic']),
  customInstructions: z.string().max(500, 'Custom instructions too long').optional(),
});

export const createStorySchema = storyParametersSchema;

export type StoryParametersInput = z.infer<typeof storyParametersSchema>;
export type CreateStoryInput = z.infer<typeof createStorySchema>;
