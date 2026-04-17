import { User } from '../models/User.js';

export const userRepository = {
  async findByExternalId(externalId) {
    return User.findOne({ externalId }).lean();
  },

  async upsertByExternalId(externalId, payload) {
    return User.findOneAndUpdate(
      { externalId },
      { $set: payload, $setOnInsert: { externalId } },
      { new: true, upsert: true, lean: true }
    );
  },

  async patchByExternalId(externalId, partialPayload) {
    return User.findOneAndUpdate(
      { externalId },
      { $set: partialPayload },
      { new: true, lean: true }
    );
  },
};
