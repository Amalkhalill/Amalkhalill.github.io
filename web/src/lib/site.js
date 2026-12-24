export const settings = { apiUrl: '', fiverrUrl: '', photo: '', cv: '', preview: false, ...window.PORTFOLIO };

// The folder the site lives in, read once at start, before any navigation.
const root = new URL('./', document.baseURI);
export const rootPath = root.pathname;
export const asset = (path) => (/^https:/.test(path) ? path : new URL(path, root).href);

export const person = {
  name: 'Amal Khalil',
  title: 'Full Stack Developer',
  place: 'Lahore, Pakistan',
  github: 'https://github.com/Amalkhalill',
};

export const experience = [
  {
    title: 'Full Stack Developer Intern',
    place: 'Nextbridge Ltd., Lahore',
    time: 'July to December 2026',
    points: [
      'Worked on three web apps, from database to screen: a learning management system, a flash deal platform and a lab chatbot.',
      'Built REST APIs with Node.js and Express, and React screens for admins, teachers and students.',
      'Worked with role-based login, file uploads, live notifications, database migrations and load testing.',
    ],
  },
];

export const education = { title: 'BS Computer Science', place: 'Air University', result: 'CGPA 3.61' };
