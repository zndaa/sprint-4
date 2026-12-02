import mongoose, { Schema } from "mongoose";
import { formatDate, parseDate } from "../utils/date";

const eventSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Seminer", "Atölye", "Söyleşi", "Yarışma"],
    },
    capacity: { type: Number, required: true, min: 1 },
    date: {
      type: Date,
      required: true,
      set: parseDate,
      get: formatDate,
    },
    time: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { getters: true },
    id: false,
  }
);

export const Event = mongoose.model("Event", eventSchema);