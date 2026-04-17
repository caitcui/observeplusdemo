import { apiClient } from './apiClient';

export const remoteUserService = {
  getCurrentUser(userId) {
    return apiClient.get('/api/users/me', { userId });
  },

  upsertCurrentUser(userId, payload) {
    return apiClient.put('/api/users/me', payload, { userId });
  },

  patchCurrentUser(userId, payload) {
    return apiClient.patch('/api/users/me', payload, { userId });
  },
};
