// models/user.model.ts

import mongoose, {
  Schema,
  model,
  InferSchemaType,
  Types,
  models,
} from "mongoose";

const UserSchema = new Schema(
  {
    fullname: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    image: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

export type IUser = InferSchemaType<typeof UserSchema> & {
  _id: Types.ObjectId;
};

export const UserModel =
  (models.User as mongoose.Model<IUser>) || model<IUser>("User", UserSchema);
