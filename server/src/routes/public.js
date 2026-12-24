import { Router } from 'express';
import { messageLimit } from '../middleware/limits.js';
import { Certificate, Message, Project, Skill } from '../models/index.js';
import { messageInput } from '../validation.js';

export function publicRoutes() {
  const router = Router();

  // Everything the site shows, in one request.
  router.get('/content', async (req, res) => {
    const [projects, skills, certificates] = await Promise.all([
      Project.find({ visible: true }).sort('order'),
      Skill.find().sort('order'),
      Certificate.find().sort('order'),
    ]);
    res.json({ projects, skills, certificates });
  });

  router.post('/messages', messageLimit(), async (req, res) => {
    const { website, ...message } = messageInput.parse(req.body);
    if (!website) await Message.create(message); // a bot gets the same answer, but nothing is saved
    res.status(201).json({ ok: true });
  });

  return router;
}
