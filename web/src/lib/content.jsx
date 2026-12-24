import { createContext, useContext, useEffect, useState } from 'react';
import builtIn from '../data/content.json';
import { api } from './api.js';
import { settings } from './site.js';

const KEY = 'portfolio-content';
const IN_TIME = 2500;
const Content = createContext(builtIn);
const usable = (data) => Array.isArray(data?.projects) && Array.isArray(data.skills) && Array.isArray(data.certificates);

const stored = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return usable(data) ? data : null;
  } catch {
    return null;
  }
};

// The page never waits for the server: it starts with the built-in or last seen content.
// A late answer is kept for the next visit, so nothing changes while someone is reading.
export function ContentProvider({ children }) {
  const [state, setState] = useState(() => ({ content: (settings.apiUrl && stored()) || builtIn, loading: Boolean(settings.apiUrl) }));

  useEffect(() => {
    if (!settings.apiUrl) return;
    const started = Date.now();
    api('/content')
      .then((data) => {
        if (!usable(data)) return;
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ }
        setState((old) => {
          // A project page that is not known yet needs the answer, however late it is.
          const more = data.projects.some((p) => !old.content.projects.some((q) => q.slug === p.slug));
          return { content: more || Date.now() - started < IN_TIME ? data : old.content, loading: false };
        });
      })
      .catch(() => setState((old) => ({ ...old, loading: false })));
  }, []);

  return <Content value={state}>{children}</Content>;
}

export const useContent = () => useContext(Content);
