
import mongoose, { Types, Model, HydratedDocument } from "mongoose";
import { CommentModel } from "./comment.model";

export interface IPost {
  content: string;
  createdBy: Types.ObjectId;
}

export type PostDocument = HydratedDocument<IPost>;

const postSchema = new mongoose.Schema<IPost>(
  {
    content: { type: String, required: true, trim: true, minlength: 1, maxlength: 5000 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);


postSchema.pre("deleteOne", { document: true, query: false }, async function () {
  await CommentModel.deleteMany({ postId: this._id });
});

export const PostModel =
  (mongoose.models.Post as Model<IPost>) ||
  mongoose.model<IPost>("Post", postSchema);