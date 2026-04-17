import { pgPool } from '../db/postgres.js';

export const sessionRepository = {
  async createSession({ id, userId, appointmentId, completedAt, payload }) {
    const query = `
      INSERT INTO sessions (
        id,
        user_id,
        appointment_id,
        completed_at,
        payload
      )
      VALUES ($1, $2, $3, $4, $5::jsonb)
      RETURNING id, user_id, appointment_id, completed_at, payload, created_at, updated_at
    `;

    const values = [id, userId, appointmentId, completedAt, JSON.stringify(payload)];
    const result = await pgPool.query(query, values);
    return result.rows[0];
  },

  async listSessionsByUser(userId, { limit = 200, offset = 0 } = {}) {
    const result = await pgPool.query(
      `
      SELECT id, user_id, appointment_id, completed_at, payload, created_at, updated_at
      FROM sessions
      WHERE user_id = $1
      ORDER BY completed_at DESC
      LIMIT $2 OFFSET $3
      `,
      [userId, limit, offset]
    );

    return result.rows;
  },

  async getSessionById(id) {
    const result = await pgPool.query(
      `
      SELECT id, user_id, appointment_id, completed_at, payload, created_at, updated_at
      FROM sessions
      WHERE id = $1
      `,
      [id]
    );
    return result.rows[0] || null;
  },

  async deleteSessionById(id, userId) {
    const result = await pgPool.query(
      `DELETE FROM sessions WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );
    return result.rowCount > 0;
  },
};
