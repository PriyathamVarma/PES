import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGalleryPhoto {
  _id: mongoose.Types.ObjectId;
  url: string;
  caption?: string;
  order: number;
}

export interface IGalleryAlbum extends Document {
  name: string;
  slug: string;
  description?: string;
  category?: string;
  focus?: string;
  coverImage?: string;
  published: boolean;
  photos: IGalleryPhoto[];
  createdAt: Date;
  updatedAt: Date;
}

const GalleryPhotoSchema = new Schema<IGalleryPhoto>(
  {
    url: { type: String, required: true },
    caption: { type: String },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const GalleryAlbumSchema = new Schema<IGalleryAlbum>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    category: { type: String },
    focus: { type: String, index: true },
    coverImage: { type: String },
    published: { type: Boolean, default: false },
    photos: { type: [GalleryPhotoSchema], default: [] },
  },
  { timestamps: true }
);

const GalleryAlbumModel: Model<IGalleryAlbum> =
  mongoose.models.GalleryAlbum ||
  mongoose.model<IGalleryAlbum>("GalleryAlbum", GalleryAlbumSchema);

export default GalleryAlbumModel;
