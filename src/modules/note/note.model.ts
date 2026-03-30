import { Schema, Types, InferSchemaType, model } from "mongoose";

// 1. Schema Definition
const NoteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    content: {
      type: String,
      default: "",
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    isPinned: {
      type: Boolean,
      default: false,
    },

    isArchived: {
      type: Boolean,
      default: false,
      index: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// 2. Infer Type (BEST PRACTICE)
export type INote = InferSchemaType<typeof NoteSchema> & {
  _id: Types.ObjectId;
};

// 3. Model
export const NoteModel = model<INote>("Note", NoteSchema);
