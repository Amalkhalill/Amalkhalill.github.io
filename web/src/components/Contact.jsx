import { ArrowUpRight, Briefcase, Check, Code, Mail, UserRound } from 'lucide-react';
import { person, settings } from '../lib/site.js';
import ContactForm from './ContactForm.jsx';

const helpful = ['What you want to build or fix', 'What you already have, such as a design or code', 'When you need it'];

const links = [
  { label: 'Email', text: settings.email, href: settings.email && `mailto:${settings.email}`, Icon: Mail },
  { label: 'LinkedIn', text: 'linkedin.com/in/amal-khalil-12912225b', href: 'https://www.linkedin.com/in/amal-khalil-12912225b', Icon: UserRound },
  { label: 'GitHub', text: 'github.com/Amalkhalill', href: person.github, Icon: Code },
  { label: 'Fiverr', text: 'Found me there? Message me on Fiverr', href: settings.fiverrUrl, Icon: Briefcase },
].filter((link) => link.href);

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div>
          <h2>Let's build something together</h2>
          <p className="lead">Have a project, a job opportunity or a question? Send me a message and I will reply by email.</p>

          <p><strong>Helpful to include</strong></p>
          <ul className="helpful">
            {helpful.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
          </ul>

          <ul className="links">
            {links.map(({ label, text, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener">
                  <Icon size={24} aria-hidden="true" />
                  <span><strong>{label}</strong><small>{text}</small></span>
                  <ArrowUpRight size={24} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {settings.formKey && <ContactForm />}
      </div>
    </section>
  );
}