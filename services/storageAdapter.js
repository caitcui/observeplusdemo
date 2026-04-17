import { getItem, setItem, removeItem, STORAGE_KEYS } from './storageService';
import { remoteSessionService } from './remoteSessionService';
import { remoteTagSuggestionService } from './remoteTagSuggestionService';
import { getSuggestedTags as getLocalSuggestedTags } from './tagSuggestionService';

const STORAGE_MODE = process.env.EXPO_PUBLIC_STORAGE_MODE || 'local';

export const storageAdapter = {
  isRemoteEnabled() {
    return STORAGE_MODE === 'remote';
  },

  async saveCompletedSession({ userId, sessionRecord }) {
    if (this.isRemoteEnabled()) {
      return remoteSessionService.createSession(userId, sessionRecord);
    }

    const sessions = await getItem(STORAGE_KEYS.COMPLETED_SESSIONS, []);
    sessions.push(sessionRecord);
    await setItem(STORAGE_KEYS.COMPLETED_SESSIONS, sessions);
    return sessionRecord;
  },

  async listCompletedSessions({ userId }) {
    if (this.isRemoteEnabled()) {
      return remoteSessionService.listSessions(userId);
    }

    return getItem(STORAGE_KEYS.COMPLETED_SESSIONS, []);
  },

  async getTagSuggestions({ userId, availableTags = [], limit = 6 }) {
    if (this.isRemoteEnabled()) {
      const remote = await remoteTagSuggestionService.getSuggestedTags(userId, limit);
      if (remote.length > 0) return remote;
    }

    return getLocalSuggestedTags(availableTags, limit);
  },

  async deleteCompletedSession({ userId, sessionId }) {
    if (this.isRemoteEnabled()) {
      await remoteSessionService.deleteSession(userId, sessionId);
      return true;
    }

    const sessions = await getItem(STORAGE_KEYS.COMPLETED_SESSIONS, []);
    if (!Array.isArray(sessions)) {
      return false;
    }

    const updatedSessions = sessions.filter((session) => session.id !== sessionId);
    await setItem(STORAGE_KEYS.COMPLETED_SESSIONS, updatedSessions);
    return true;
  },

  getItem,
  setItem,
  removeItem,
};
