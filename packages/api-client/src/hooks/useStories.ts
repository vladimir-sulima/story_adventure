import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storyService } from '../services/story.service';
import type { StoryParameters } from '@story-adventure/types';

export const useStories = () => {
  return useQuery({
    queryKey: ['stories'],
    queryFn: storyService.getAll,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useStory = (id: string) => {
  return useQuery({
    queryKey: ['story', id],
    queryFn: () => storyService.getById(id),
    enabled: !!id,
  });
};

export const useCreateStory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (parameters: StoryParameters) => storyService.create(parameters),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stories'] });
    },
  });
};

export const useUpdateStory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => storyService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['story', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['stories'] });
    },
  });
};

export const useDeleteStory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => storyService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stories'] });
    },
  });
};

export const useContinueStory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, choiceId }: { id: string; choiceId?: string }) =>
      storyService.continueStory(id, choiceId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['story', variables.id] });
    },
  });
};
