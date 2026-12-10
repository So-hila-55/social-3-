

import mongoose, { Types, Model, HydratedDocument } from "mongoose";

export interface IComment {
  content: string;
  postId: Types.ObjectId;
  createdBy: Types.ObjectId;
}

export type CommentDocument = HydratedDocument<IComment>;

const commentSchema = new mongoose.Schema<IComment>(
  {
    content: { type: String, required: true, trim: true, minlength: 1, maxlength: 2000 },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true, index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true }
);

export const CommentModel =
  (mongoose.models.Comment as Model<IComment>) ||
  mongoose.model<IComment>("Comment", commentSchema);