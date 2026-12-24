import mongoose from 'mongoose';

const { Schema, model } = mongoose;

// Send "id" to the browser instead of MongoDB's "_id" and "__v".
const options = {
  timestamps: true,
  toJSON: {
    versionKey: false,
    transform: (doc, { _id, updatedAt, ...rest }) => ({ id: String(_id), ...rest }),
  },
};
const text = { type: String, default: '', trim: true };
const needed = { type: String, required: true, trim: true };
const order = { type: Number, default: 0 };

const projectSchema = new Schema({
  slug: { ...needed, unique: true },
  title: needed,
  summary: needed,
  problem: text,
  features: [String],
  role: text,
  challenges: [new Schema({ title: needed, text: needed }, { _id: false })],
  tech: [String],
  images: [new Schema({ src: needed, caption: text }, { _id: false })],
  demo: { type: String, enum: ['', 'quiz', 'rush', 'chat'], default: '' },
  note: text,
  github: text,
  live: text,
  featured: { type: Boolean, default: false },
  visible: { type: Boolean, default: true },
  order,
}, options);

const skillSchema = new Schema({
  name: { ...needed, unique: true },
  group: { type: String, required: true, enum: ['Frontend', 'Backend', 'Database', 'Tools'] },
  order,
}, options);

const certificateSchema = new Schema({ title: needed, issuer: needed, date: text, url: text, order }, options);

const messageSchema = new Schema({
  name: needed,
  email: needed,
  topic: needed,
  body: needed,
  status: { type: String, enum: ['new', 'read', 'done'], default: 'new' },
}, options);
messageSchema.index({ createdAt: -1 });

export const Project = model('Project', projectSchema);
export const Skill = model('Skill', skillSchema);
export const Certificate = model('Certificate', certificateSchema);
export const Message = model('Message', messageSchema);
