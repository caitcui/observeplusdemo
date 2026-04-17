import { pgPool } from '../db/postgres.js';

const DECAY_DAYS = 7;
const FREQ_WEIGHT = 0.4;
const RECENCY_WEIGHT = 0.6;

const calculateFrequencyScore = (count) => Math.log(count + 1) / Math.log(100);

const calculateRecencyScore = (lastUsedEpochMs) => {
  const now = Date.now();
  const daysAgo = (now - lastUsedEpochMs) / (1000 * 60 * 60 * 24);
  const score = Math.exp(-daysAgo / DECAY_DAYS);
  return Math.max(0, Math.min(1, score));
};

const normalizeTag = (tag) => (typeof tag === 'string' ? tag.trim() : '');

export const getSuggestedTagsForUser = async (userId, limit = 6) => {
  const result = await pgPool.query(
    `
    SELECT payload, completed_at
    FROM sessions
    WHERE user_id = $1
    ORDER BY completed_at DESC
    LIMIT 500
    `,
    [userId]
  );

  const usage = {};

  result.rows.forEach((row) => {
    const payload = row.payload || {};
    const tags = Array.isArray(payload.tags) ? payload.tags : [];
    const peopleCategory = normalizeTag(payload.peopleCategory);
    const actionsCategory = normalizeTag(payload.actionsCategory);

    const allTags = [
      ...tags,
      ...(peopleCategory ? [peopleCategory] : []),
      ...(actionsCategory ? [actionsCategory] : []),
    ]
      .map(normalizeTag)
      .filter(Boolean);

    allTags.forEach((tag) => {
      const key = tag.toLowerCase();
      const completedAt = new Date(row.completed_at).getTime();

      if (!usage[key]) {
        usage[key] = {
          tag,
          count: 0,
          lastUsed: 0,
        };
      }

      usage[key].count += 1;
      usage[key].lastUsed = Math.max(usage[key].lastUsed, completedAt);
    });
  });

  const scored = Object.values(usage).map((item) => {
    const freq = calculateFrequencyScore(item.count);
    const recency = calculateRecencyScore(item.lastUsed);
    const score = FREQ_WEIGHT * freq + RECENCY_WEIGHT * recency;

    return {
      tag: item.tag,
      score,
      count: item.count,
      lastUsed: item.lastUsed,
    };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.tag);
};
