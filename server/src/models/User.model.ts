import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUserProfile {
  name:       string;
  role:       string;
  experience: string;
  location:   string;
  skills:     string[];
  linkedin:   string;
  github:     string;
}

export interface IUserResume {
  filename:   string;
  mimetype:   string;
  size:       number;
  data:       Buffer;
  uploadedAt: Date;
}

export interface IUserDocument extends Document {
  email:        string;
  phone:        string;
  passwordHash: string;
  profile:      IUserProfile;
  resume?:      IUserResume;
}

const ProfileSchema = new Schema<IUserProfile>(
  {
    name:       { type: String, default: '' },
    role:       { type: String, default: '' },
    experience: { type: String, default: '' },
    location:   { type: String, default: '' },
    skills:     { type: [String], default: [] },
    linkedin:   { type: String, default: '' },
    github:     { type: String, default: '' },
  },
  { _id: false }
);

const ResumeSchema = new Schema<IUserResume>(
  {
    filename:   { type: String, required: true },
    mimetype:   { type: String, required: true },
    size:       { type: Number, required: true },
    data:       { type: Buffer, required: true },
    uploadedAt: { type: Date,   required: true },
  },
  { _id: false }
);

const UserSchema = new Schema<IUserDocument>(
  {
    email:        { type: String, required: true, trim: true, lowercase: true, unique: true },
    phone:        { type: String, required: true, trim: true, unique: true },
    passwordHash: { type: String, required: true },
    profile:      { type: ProfileSchema, default: () => ({}) },
    resume:       { type: ResumeSchema,  default: undefined },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const UserModel: Model<IUserDocument> = mongoose.model<IUserDocument>('User', UserSchema);
