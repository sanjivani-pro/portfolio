import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  live_url?: string;
  github_url?: string;
  technologies: string[];
  key_features: string[];
  image_url?: string;
  image_urls: string[];
  created_at: Date;
  updated_at: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    live_url: { type: String },
    github_url: { type: String },
    technologies: { type: [String], default: [] },
    key_features: { type: [String], default: [] },
    image_url: { type: String },
    image_urls: { type: [String], default: [] },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
