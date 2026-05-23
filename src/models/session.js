import mongoose, { model } from "mongoose";




const sessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  refreshTokenHash: {
    type: String,
    default: "",
  },

  ip: {
    type: String,
    required: true,
  },

  userAgent: {
    type: String,
    required: true,
  },

  revoked: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const sessionModel = mongoose.model("Session", sessionSchema);

export default sessionModel;