import mongoose, { Schema, Document, Model } from 'mongoose';

export type WorkType  = 'remote' | 'hybrid' | 'onsite';
export type StatusKey = 'saved' | 'applied' | 'interviewing' | 'offer' | 'rejected' | 'ghosted';

export interface IJobDocument extends Document {
  company:      string;
  role:         string;
  workType:     WorkType;
  location:     string;
  status:       StatusKey;
  appliedDate:  string | null;
  followUpDate: string | null;
  source:       string;
  salaryMin:    number | null;
  salaryMax:    number | null;
  jobUrl:       string;
  notes:        string;
}

const JobSchema = new Schema<IJobDocument>(
  {
    company:      { type: String, required: true, trim: true, maxlength: 200 },
    role:         { type: String, required: true, trim: true, maxlength: 200 },
    workType:     { type: String, required: true, enum: ['remote', 'hybrid', 'onsite'] },
    location:     { type: String, default: '',   trim: true, maxlength: 200 },
    status:       {
      type:    String,
      required: true,
      enum:    ['saved', 'applied', 'interviewing', 'offer', 'rejected', 'ghosted'],
      default: 'saved',
    },
    appliedDate:  { type: String, default: null },
    followUpDate: { type: String, default: null },
    source:       { type: String, default: '',   trim: true },
    salaryMin:    { type: Number, default: null,  min: 0 },
    salaryMax:    { type: Number, default: null,  min: 0 },
    jobUrl:       { type: String, default: '',   trim: true },
    notes:        { type: String, default: '',   maxlength: 5000 },
  },
  {
    timestamps: true,  // auto-manages createdAt / updatedAt
    versionKey: false, // removes __v
  }
);

// Map _id → id and serialize timestamps to ISO strings to match the frontend Job type
JobSchema.set('toJSON', {
  virtuals: false,
  transform(_doc, ret: any) {
    ret.id = (ret._id as mongoose.Types.ObjectId).toString();
    delete ret._id;
    if (ret.createdAt instanceof Date) { ret.createdAt = ret.createdAt.toISOString(); }
    if (ret.updatedAt instanceof Date) { ret.updatedAt = ret.updatedAt.toISOString(); }
    return ret;
  },
});

export const JobModel: Model<IJobDocument> = mongoose.model<IJobDocument>('Job', JobSchema);
