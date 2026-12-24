// What the admin forms show. The backend checks every value again.
const order = { key: 'order', label: 'Position (1 comes first)', type: 'number' };

export const collections = {
  projects: {
    one: 'project',
    title: (item) => item.title,
    empty: { slug: '', title: '', summary: '', problem: '', features: [], role: '', challenges: [], tech: [], images: [], demo: '', note: '', github: '', live: '', featured: true, visible: true, order: 10 },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'slug', label: 'Address, for example my-shop', type: 'text', required: true },
      { key: 'summary', label: 'Short description', type: 'area', required: true },
      { key: 'problem', label: 'The problem', type: 'area' },
      { key: 'role', label: 'My part', type: 'area' },
      { key: 'features', label: 'Features, one per line', type: 'lines' },
      { key: 'challenges', label: 'Challenges, one per line: title | text', type: 'pairs', parts: ['title', 'text'] },
      { key: 'tech', label: 'Technologies, one per line', type: 'lines' },
      { key: 'images', label: 'Pictures, one per line: images/name.webp | caption', type: 'pairs', parts: ['src', 'caption'] },
      { key: 'github', label: 'GitHub link', type: 'text' },
      { key: 'live', label: 'Live app link', type: 'text' },
      { key: 'note', label: 'Note', type: 'area' },
      { key: 'demo', label: 'Demo', type: 'select', options: [['', 'No demo'], ['quiz', 'Quiz'], ['rush', 'Load test'], ['chat', 'Chatbot']] },
      order,
      { key: 'featured', label: 'Large card with its own page', type: 'tick' },
      { key: 'visible', label: 'Show on the site', type: 'tick' },
    ],
  },
  skills: {
    one: 'skill',
    title: (item) => `${item.name} (${item.group})`,
    empty: { name: '', group: 'Frontend', order: 10 },
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'group', label: 'Group', type: 'select', options: ['Frontend', 'Backend', 'Database', 'Tools'].map((g) => [g, g]) },
      order,
    ],
  },
  certificates: {
    one: 'certificate',
    title: (item) => item.title,
    empty: { title: '', issuer: '', date: '', url: '', order: 10 },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'issuer', label: 'Given by', type: 'text', required: true },
      { key: 'date', label: 'Date, for example November 2026', type: 'text' },
      { key: 'url', label: 'Link to the certificate', type: 'text' },
      order,
    ],
  },
};

const lines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean);

export const toForm = (fields, item) => Object.fromEntries(fields.map(({ key, type, parts }) => {
  if (type === 'lines') return [key, item[key].join('\n')];
  if (type === 'pairs') return [key, item[key].map((row) => parts.map((part) => row[part]).join(' | ')).join('\n')];
  return [key, item[key]];
}));

export const fromForm = (fields, form) => Object.fromEntries(fields.map(({ key, type, parts }) => {
  if (type === 'lines') return [key, lines(form[key])];
  if (type === 'pairs') {
    return [key, lines(form[key]).map((line) => {
      const [first, ...rest] = line.split('|');
      return { [parts[0]]: first.trim(), [parts[1]]: rest.join('|').trim() };
    })];
  }
  return [key, form[key]];
}));
