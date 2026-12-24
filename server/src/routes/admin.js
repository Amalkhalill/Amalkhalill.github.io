import { Router } from 'express';
import { login, requireAdmin } from '../middleware/auth.js';
import { loginLimit } from '../middleware/limits.js';
import { Certificate, Message, Project, Skill } from '../models/index.js';
import { certificateInput, projectInput, skillInput, statusInput } from '../validation.js';
import { crud, inbox } from './crud.js';

export function adminRoutes() {
  const router = Router();
  router.post('/login', loginLimit(), (req, res) => res.json({ token: login(req.body?.password) }));

  router.use(requireAdmin); // everything below needs a valid login
  router.use('/messages', inbox(Message, statusInput));
  router.use('/projects', crud(Project, projectInput));
  router.use('/skills', crud(Skill, skillInput));
  router.use('/certificates', crud(Certificate, certificateInput));
  return router;
}
