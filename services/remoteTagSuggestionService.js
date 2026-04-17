import { apiClient } from './apiClient';

export const remoteTagSuggestionService = {
  async getSuggestedTags(userId, limit = 6) {
    const data = await apiClient.get(`/api/tags/suggestions?limit=${limit}`, { userId });
    return Array.isArray(data) ? data : [];
  },
};
