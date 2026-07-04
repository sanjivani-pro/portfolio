import mongoose, { Schema, Document } from 'mongoose';

export interface IComment extends Document {
  name?: string;
  comment: string;
  image_url?: string;
  likes: number;
  is_pinned: boolean;
  replies: any[]; // Using any array for flexibility, can be typed further
  liked_by_admin: boolean;
  created_at: Date;
}

const CommentSchema: Schema = new Schema(
  {
    name: { type: String },
    comment: { type: String, required: true },
    image_url: { type: String },
    likes: { type: Number, default: 0 },
    is_pinned: { type: Boolean, default: false },
    replies: { type: [Schema.Types.Mixed], default: [] },
    liked_by_admin: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

export default mongoose.models.Comment || mongoose.model<IComment>('Comment', CommentSchema);
