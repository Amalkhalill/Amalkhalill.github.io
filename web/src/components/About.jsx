import { asset, person, settings } from '../lib/site.js';

const facts = [['3', 'full stack apps in my internship'], ['6', 'months at Nextbridge Ltd.'], ['3.61', 'CGPA in Computer Science']];

export default function About() {
  return (
    <section className="about" id="about">
      <div className={settings.photo ? 'wrap with-photo' : 'wrap'}>
        {settings.photo && <img className="photo" src={asset(settings.photo)} alt={person.name} />}
        <div>
          <h2>About me</h2>
          <p className="lead">I'm a Computer Science graduate who likes to understand a problem before writing code for it.</p>
          <p>My internship taught me to think about what goes wrong in real use: two people clicking at once, a payment that times out, data that doesn't match. I work on both sides of an app, the React screens and the Node.js server behind them.</p>
        </div>
        <ul className="facts">{facts.map(([number, label]) => <li key={label}><strong>{number}</strong>{label}</li>)}</ul>
      </div>
    </section>
  );
}
