import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    externalId: { type: String, required: true, unique: true, index: true },
    email: { type: String, index: true },
    displayName: { type: String },
    role: { type: String, default: 'therapist' },
    preferences: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const User = mongoose.model('User', UserSchema);
