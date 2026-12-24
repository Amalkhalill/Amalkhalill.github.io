import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { person, settings } from '../lib/site.js';
import ContactForm from './ContactForm.jsx';

export default function Contact() {
  const [from, setFrom] = useState('');
  const hasForm = Boolean(settings.apiUrl || settings.preview);
  const option = (value, label) => (
    <button type="button" className="btn" aria-pressed={from === value} onClick={() => setFrom(value)}>{label}</button>
  );

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div>
          <h2>Tell me what you want to build</h2>
          <p className="lead">Say what you need, what you already have and when you need it.</p>
          {hasForm && (
            <div className="from" role="group" aria-labelledby="from-label">
              <strong id="from-label">Where did you find me?</strong>
              <div className="btns">{option('fiverr', 'On Fiverr')}{option('other', 'Somewhere else')}</div>
            </div>
          )}
          {(!hasForm || from === 'fiverr') && (
            <div className="fiverr" role="status">
              <p>If you found me on Fiverr, please send me a message there, so that everything stays in one place.</p>
            </div>
          )}
        </div>
        <div>
          {from === 'other' && <ContactForm />}
          <ul className="links">
            {settings.fiverrUrl && <li><a href={settings.fiverrUrl} target="_blank" rel="noopener">Fiverr<ArrowUpRight size={34} aria-hidden="true" /></a></li>}
            <li><a href={person.github} target="_blank" rel="noopener">GitHub<ArrowUpRight size={34} aria-hidden="true" /></a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
