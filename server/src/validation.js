import { z } from 'zod';

const text = (min, max) => z.string().trim().min(min).max(max);
const link = z.union([z.literal(''), z.url({ protocol: /^https?$/ }).max(300)]);
const order = z.coerce.number().int().min(0).max(999);
const list = (item, max) => z.array(item).max(max);

export const messageInput = z.object({
  name: text(2, 80),
  email: z.string().trim().max(120).pipe(z.email()),
  topic: z.enum(['React website', 'Backend or API', 'Complete web app', 'Fix or new feature', 'Job or interview', 'Something else']),
  body: text(10, 3000),
  website: z.string().max(200).optional(), // hidden field: people leave it empty, bots fill it in
});

export const statusInput = z.object({ status: z.enum(['new', 'read', 'done']) });

export const projectInput = z.object({
  slug: z.string().trim().max(60).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use small letters, numbers and dashes'),
  title: text(1, 80),
  summary: text(1, 300),
  problem: text(0, 800),
  features: list(text(1, 200), 12),
  role: text(0, 800),
  challenges: list(z.object({ title: text(1, 100), text: text(1, 600) }), 8),
  tech: list(text(1, 40), 20),
  images: list(
    z.object({
      src: text(1, 300).refine((v) => /^https:\/\//.test(v) || /^images\/[\w./-]+$/.test(v), 'Use images/name.webp or an https link'),
      caption: text(0, 100),
    }),
    12,
  ),
  demo: z.enum(['', 'quiz', 'rush', 'chat']),
  note: text(0, 400),
  github: link,
  live: link,
  featured: z.boolean(),
  visible: z.boolean(),
  order,
});

export const skillInput = z.object({ name: text(1, 40), group: z.enum(['Frontend', 'Backend', 'Database', 'Tools']), order });
export const certificateInput = z.object({ title: text(1, 120), issuer: text(1, 80), date: text(0, 40), url: link, order });
