import mongoose, { Schema, Document } from 'mongoose';

export interface ITechStack extends Document {
  name: string;
  logo_url?: string;
  created_at: Date;
}

const TechStackSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    logo_url: { type: String },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

export default mongoose.models.TechStack || mongoose.model<ITechStack>('TechStack', TechStackSchema);
