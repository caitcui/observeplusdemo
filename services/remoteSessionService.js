import { apiClient } from './apiClient';

const mapSessionRecordToApiPayload = (sessionRecord) => ({
  id: sessionRecord.id,
  appointmentId: sessionRecord.appointmentId,
  completedAt: sessionRecord.timestamp
    ? new Date(sessionRecord.timestamp).toISOString()
    : new Date().toISOString(),
  payload: {
    notes: sessionRecord.notes || '',
    tags: sessionRecord.tags || [],
    peopleCategory: sessionRecord.peopleCategory || '',
    actionsCategory: sessionRecord.actionsCategory || '',
    signature: sessionRecord.signature || '',
    client: sessionRecord.client || '',
    date: sessionRecord.date || '',
  },
});

const mapApiSessionToRecord = (row) => ({
  id: row.id,
  appointmentId: row.appointment_id,
  timestamp: new Date(row.completed_at).getTime(),
  ...(row.payload || {}),
});

export const remoteSessionService = {
  async createSession(userId, sessionRecord) {
    const payload = mapSessionRecordToApiPayload(sessionRecord);
    const data = await apiClient.post('/api/sessions', payload, { userId });
    return mapApiSessionToRecord(data);
  },

  async listSessions(userId, { limit = 200, offset = 0 } = {}) {
    const data = await apiClient.get(`/api/sessions?limit=${limit}&offset=${offset}`, {
      userId,
    });

    return Array.isArray(data) ? data.map(mapApiSessionToRecord) : [];
  },

  async getSession(userId, sessionId) {
    const data = await apiClient.get(`/api/sessions/${sessionId}`, { userId });
    return mapApiSessionToRecord(data);
  },

  async deleteSession(userId, sessionId) {
    await apiClient.delete(`/api/sessions/${sessionId}`, { userId });
  },
};
