import { person, settings } from '../lib/site.js';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span><strong>{person.name}</strong>, {person.title}, {person.place}</span>
        <span className="foot-links">
          {settings.email && <a href={`mailto:${settings.email}`}>Email</a>}
          <a href="https://www.linkedin.com/in/amal-khalil-12912225b" target="_blank" rel="noopener">LinkedIn</a>
          <a href={person.github} target="_blank" rel="noopener">GitHub</a>
        </span>
        <span>© {new Date().getFullYear()} {person.name}</span>
      </div>
    </footer>
  );
}