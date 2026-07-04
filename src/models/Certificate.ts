import mongoose, { Schema, Document } from 'mongoose';

export interface ICertificate extends Document {
  title: string;
  image_url?: string;
  created_at: Date;
}

const CertificateSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    image_url: { type: String },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

export default mongoose.models.Certificate || mongoose.model<ICertificate>('Certificate', CertificateSchema);
