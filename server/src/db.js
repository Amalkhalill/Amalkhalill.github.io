import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import { config } from './config.js';
import { Certificate, Message, Project, Skill } from './models/index.js';

export async function connect() {
  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 10_000 });
  await Promise.all([Project, Skill, Certificate, Message].map((model) => model.init())); // builds the indexes
}

// Fills the collections once. A marker is kept, so items deleted in the admin page stay deleted.
export async function seedOnce() {
  const marks = mongoose.connection.collection('setup');
  if (await marks.findOne({ _id: 'content' })) return;
  const content = JSON.parse(await readFile(new URL('./seed/content.json', import.meta.url), 'utf8'));
  for (const [Model, items] of [[Project, content.projects], [Skill, content.skills], [Certificate, content.certificates]]) {
    if (!(await Model.exists({}))) await Model.insertMany(items);
  }
  await marks.updateOne({ _id: 'content' }, { $set: { at: new Date() } }, { upsert: true });
}

export const disconnect = () => mongoose.disconnect();
