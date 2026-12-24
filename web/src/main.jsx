import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router';
import '@fontsource-variable/schibsted-grotesk';
import './styles/base.css';
import './styles/home.css';
import './styles/project.css';
import './styles/demos.css';
import './styles/forms.css';
import App from './App.jsx';
import { rootPath, settings } from './lib/site.js';

// Inside a preview frame, or opened as a file, there is no real address to change.
const inPage = settings.preview || location.protocol === 'file:';

createRoot(document.getElementById('root')).render(
  inPage ? <MemoryRouter><App /></MemoryRouter> : <BrowserRouter basename={rootPath}><App /></BrowserRouter>,
);
