import { apiClient } from '../client';
import type { Story, StoryParameters, ApiResponse } from '@story-adventure/types';

export const storyService = {
  async getAll(): Promise<Story[]> {
    const response = await apiClient.get<ApiResponse<Story[]>>('/stories');
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error('Failed to fetch stories');
  },

  async getById(id: string): Promise<Story> {
    const response = await apiClient.get<ApiResponse<Story>>(`/stories/${id}`);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error('Failed to fetch story');
  },

  async create(parameters: StoryParameters): Promise<Story> {
    const response = await apiClient.post<ApiResponse<Story>>('/stories', parameters);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error?.message || 'Failed to create story');
  },

  async update(id: string, data: Partial<Story>): Promise<Story> {
    const response = await apiClient.put<ApiResponse<Story>>(`/stories/${id}`, data);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error('Failed to update story');
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/stories/${id}`);
  },

  async continueStory(id: string, choiceId?: string): Promise<Story> {
    const response = await apiClient.post<ApiResponse<Story>>(`/stories/${id}/continue`, {
      choiceId,
    });
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error('Failed to continue story');
  },
};
