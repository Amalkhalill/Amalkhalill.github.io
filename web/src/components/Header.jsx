import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { person } from '../lib/site.js';

const links = [['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Projects', 'projects'], ['Contact', 'contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(document.documentElement.dataset.mode);

  const toggle = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.mode = next;
    try { localStorage.setItem('portfolio-mode', next); } catch { /* private mode */ }
    setMode(next);
  };

  return (
    <header className="top" onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}>
      <div className="wrap">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>{person.name}</Link>
        <nav aria-label="Main" id="menu" className={open ? 'open' : ''}>
          {links.map(([label, id]) => <Link key={id} to={{ pathname: '/', hash: `#${id}` }} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <button className="icon" type="button" onClick={toggle} aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>{mode === 'dark' ? <Sun /> : <Moon />}</button>
        <button className="icon burger" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
