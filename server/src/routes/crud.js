import { Router } from 'express';
import mongoose from 'mongoose';
import { HttpError } from '../middleware/errors.js';

const checkId = (req, res, next) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) throw new HttpError(404, 'Not found');
  next();
};
const found = (doc) => {
  if (!doc) throw new HttpError(404, 'Not found');
  return doc;
};

// List, add, change and delete for one collection. Used for projects, skills and certificates.
export function crud(Model, schema) {
  const router = Router();
  router.get('/', async (req, res) => res.json(await Model.find().sort('order')));
  router.post('/', async (req, res) => res.status(201).json(await Model.create(schema.parse(req.body))));
  router.put('/:id', checkId, async (req, res) =>
    res.json(found(await Model.findByIdAndUpdate(req.params.id, { $set: schema.parse(req.body) }, { returnDocument: 'after', runValidators: true }))));
  router.delete('/:id', checkId, async (req, res) => {
    found(await Model.findByIdAndDelete(req.params.id));
    res.json({ ok: true });
  });
  return router;
}

export function inbox(Message, statusSchema) {
  const router = Router();
  router.get('/', async (req, res) => res.json(await Message.find().sort('-createdAt').limit(200)));
  router.patch('/:id', checkId, async (req, res) =>
    res.json(found(await Message.findByIdAndUpdate(req.params.id, { $set: statusSchema.parse(req.body) }, { returnDocument: 'after' }))));
  router.delete('/:id', checkId, async (req, res) => {
    found(await Message.findByIdAndDelete(req.params.id));
    res.json({ ok: true });
  });
  return router;
}
